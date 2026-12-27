// Where an accepted enquiry goes. Each configured sink is tried; one success is enough.
import { appendFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { ENQUIRY_TYPES } from '../src/lib/validate-enquiry.js'

// The API only accepts an enquiry with consent, so the time it is stored is the time of consent.
export const INSERT = `INSERT INTO enquiries (type, brand, name, email, phone, company, subject, location, timeline, link, message, page, consent_at)
VALUES ($1, NULLIF($2, ''), $3, $4, NULLIF($5, ''), NULLIF($6, ''), NULLIF($7, ''), NULLIF($8, ''), NULLIF($9, ''), NULLIF($10, ''), $11, NULLIF($12, ''), now())`
export const toParams = (e) => [e.type, e.brand, e.name, e.email, e.phone, e.company, e.subject, e.location, e.timeline, e.link, e.message, e.page]

export function mailFor(e, { from, to }) {
  const oneLine = (s) => s.replace(/[\r\n]+/g, ' ')
  const { label } = ENQUIRY_TYPES[e.type]
  const rows = [['Type', label], ['Brand', e.brand], ['Name', e.name], ['Email', e.email], ['Phone', e.phone], ['Company', e.company], ['Subject', e.subject], ['Location', e.location], ['Timescale', e.timeline], ['Link', e.link], ['Page', e.page], ['Agreed to be contacted', 'yes']]
  return {
    from,
    to,
    replyTo: { name: oneLine(e.name), address: e.email },
    subject: oneLine(`${label}: ${e.brand || e.subject || 'enquiry'}, ${e.name}`),
    text: [...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${oneLine(v)}`), '', e.message].join('\n'),
  }
}

export async function createSinks(env = process.env) {
  const sinks = []
  if (env.DATABASE_URL) {
    const { default: pg } = await import('pg')
    const pool = new pg.Pool({ connectionString: env.DATABASE_URL, max: 3, connectionTimeoutMillis: 5000 })
    pool.on('error', (err) => console.error('[db] idle client error', err.message))
    sinks.push({ name: 'database', save: (e) => pool.query(INSERT, toParams(e)) })
  }
  if (env.SMTP_HOST && env.MAIL_FROM && env.MAIL_TO) {
    const { default: nodemailer } = await import('nodemailer')
    const port = Number(env.SMTP_PORT || 587)
    const transport = nodemailer.createTransport({
      host: env.SMTP_HOST, port, secure: port === 465, connectionTimeout: 8000,
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } : undefined,
    })
    sinks.push({ name: 'email', save: (e) => transport.sendMail(mailFor(e, { from: env.MAIL_FROM, to: env.MAIL_TO })) })
  }
  if (env.ENQUIRY_LOG_FILE && env.NODE_ENV !== 'production') {
    sinks.push({
      name: 'file',
      save: async (e) => {
        await mkdir(dirname(env.ENQUIRY_LOG_FILE), { recursive: true })
        await appendFile(env.ENQUIRY_LOG_FILE, JSON.stringify({ at: new Date().toISOString(), ...e }) + '\n')
      },
    })
  }
  return sinks
}
