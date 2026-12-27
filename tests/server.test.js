import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'
import { createApp } from '../server/app.js'
import { INSERT, createSinks, mailFor, toParams } from '../server/sinks.js'
import { ENQUIRY_TYPES, validateEnquiry } from '../src/lib/validate-enquiry.js'

const servers = []
async function start(options) {
  const server = createApp({ env: {}, limit: 100, ...options }).listen(0)
  await new Promise((r) => server.once('listening', r))
  servers.push(server)
  return `http://localhost:${server.address().port}`
}
after(() => servers.forEach((s) => s.close()))

const good = { type: 'service', consent: 'yes', subject: 'Lead management', location: 'Erode', timeline: 'Within three months', name: 'Meena R', email: 'Meena@Example.com', phone: '+91 98765 43210', company: '', brand: 'crm', message: 'We need lead tracking for six people.', elapsed: 9000, page: '/companies/crm/' }
const post = (base, body, headers = {}) => fetch(`${base}/api/enquiry/`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) })

test('accepts a valid enquiry and normalises it', async () => {
  const saved = []
  const base = await start({ sinks: [{ name: 't', save: async (e) => saved.push(e) }] })
  const res = await post(base, good, { Origin: base })
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { ok: true })
  assert.equal(saved[0].email, 'meena@example.com')
  assert.equal(saved[0].page, '/companies/crm/')
})

test('rejects bad input, bots and foreign origins without saving', async () => {
  const saved = []
  const base = await start({ sinks: [{ name: 't', save: async (e) => saved.push(e) }] })
  const bad = await post(base, { ...good, name: '', email: 'nope', brand: 'other', message: 'hi' })
  assert.equal(bad.status, 422)
  assert.deepEqual(Object.keys((await bad.json()).errors).sort(), ['brand', 'email', 'message', 'name'])
  assert.equal((await post(base, { ...good, website: 'http://spam' })).status, 400)
  assert.equal((await post(base, { ...good, elapsed: 300 })).status, 400)
  assert.equal((await post(base, good, { Origin: 'https://evil.example' })).status, 400)
  assert.equal((await fetch(`${base}/api/enquiry/`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' })).status, 400)
  assert.equal((await post(base, { ...good, message: 'x'.repeat(30000) })).status, 413)
  assert.equal(saved.length, 0)
})

test('never reports success when nothing was saved', async () => {
  const none = await start({ sinks: [] })
  assert.equal((await post(none, good)).status, 503)
  const failing = { name: 'bad', save: async () => { throw new Error('down') } }
  const allFail = await start({ sinks: [failing] })
  assert.equal((await post(allFail, good)).status, 502)
  const partial = await start({ sinks: [failing, { name: 'ok', save: async () => {} }] })
  assert.equal((await post(partial, good)).status, 200)
})

test('limits repeated submissions', async () => {
  const base = await start({ sinks: [{ name: 't', save: async () => {} }], limit: 2 })
  const codes = []
  for (let i = 0; i < 3; i++) codes.push((await post(base, good)).status)
  assert.deepEqual(codes, [200, 200, 429])
})

test('works as a plain form post without JavaScript', async () => {
  const base = await start({ sinks: [{ name: 't', save: async () => {} }] })
  const fields = { ...good }
  delete fields.elapsed
  const res = await fetch(`${base}/api/enquiry/`, { method: 'POST', body: new URLSearchParams(fields) })
  assert.equal(res.status, 200)
  assert.match(await res.text(), /has been sent/)
})

test('each enquiry type asks for its own fields and drops the rest', () => {
  const required = { general: [], partnership: ['company'], company: ['brand'], product: ['subject'], service: ['brand'], career: ['subject'] }
  assert.deepEqual(Object.keys(ENQUIRY_TYPES), Object.keys(required))
  for (const [type, names] of Object.entries(required)) {
    const { errors } = validateEnquiry({ type, name: 'Meena', email: 'm@example.com', message: 'A long enough message.', consent: 'yes' })
    assert.deepEqual(Object.keys(errors), names, type)
  }
  assert.equal(validateEnquiry({ ...good, type: 'general' }).value.brand, '')
  assert.equal(validateEnquiry({ ...good, type: 'enquiry' }).value.type, 'general')
  assert.equal(validateEnquiry({ ...good, type: 'constructor' }).value.type, 'general')
})

test('consent, links and timescales are checked', () => {
  for (const consent of [undefined, '', 'no', false]) assert.ok(validateEnquiry({ ...good, consent }).errors.consent)
  assert.ok(validateEnquiry({ ...good, timeline: 'yesterday' }).errors.timeline)
  for (const link of ['javascript:alert(1)', 'example.com', 'ftp://x.y']) assert.ok(validateEnquiry({ ...good, type: 'career', link }).errors.link, link)
  assert.equal(validateEnquiry({ ...good, type: 'career', link: 'https://example.com/cv' }).errors.link, undefined)
})

test('schema upgrades an older table and the insert runs on PostgreSQL', async () => {
  const db = new PGlite()
  const schema = readFileSync('server/schema.sql', 'utf8')
  await db.exec("CREATE TABLE enquiries (id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now(), type text NOT NULL CHECK (type IN ('enquiry', 'career')), brand text, name text NOT NULL, email text NOT NULL, phone text, company text, message text NOT NULL, page text, status text NOT NULL DEFAULT 'new')")
  await db.exec("INSERT INTO enquiries (type, name, email, message) VALUES ('enquiry', 'Old', 'o@example.com', 'Kept')")
  await db.exec(schema)
  await db.exec(schema)
  assert.equal((await db.query("SELECT type FROM enquiries WHERE name = 'Old'")).rows[0].type, 'general')
  await db.exec("DELETE FROM enquiries WHERE name = 'Old'")
  await db.query(INSERT, toParams({ link: '', ...good, name: "O'Brien'); DROP TABLE enquiries;--" }))
  const { rows } = await db.query('SELECT * FROM enquiries')
  assert.equal(rows.length, 1)
  assert.equal(rows[0].company, null)
  assert.equal(rows[0].timeline, 'Within three months')
  assert.ok(rows[0].consent_at)
  assert.equal(rows[0].status, 'new')
  await db.close()
})

test('email headers cannot be injected and the file sink is off in production', async () => {
  const mail = mailFor({ ...good, name: 'A\r\nBcc: x@y.z' }, { from: 'a@b.c', to: 'd@e.f' })
  assert.doesNotMatch(mail.subject + mail.replyTo.name, /[\r\n]/)
  assert.equal((await createSinks({ ENQUIRY_LOG_FILE: 'x', NODE_ENV: 'production' })).length, 0)
})

test('serves pages, redirects old addresses and returns real 404s', async () => {
  const base = await start({ sinks: [] })
  const get = (p) => fetch(base + p, { redirect: 'manual' })
  const home = await get('/')
  assert.equal(home.status, 200)
  assert.match(home.headers.get('content-security-policy'), /default-src 'self'/)
  assert.equal(home.headers.get('x-powered-by'), null)
  for (const [from, to] of [['/aboutus', '/about-group/'], ['/carriers', '/careers/'], ['/contactus/', '/contact/'], ['/companies/', '/our-companies/'], ['/companies/crm', '/companies/crm/']]) {
    const r = await get(from)
    assert.equal(r.status, 301, from)
    assert.equal(r.headers.get('location'), to)
  }
  assert.equal((await get('/nothing-here/')).status, 404)
  assert.equal((await get('/companies/unknown/')).status, 404)
  assert.match((await get('/robots.txt')).headers.get('content-type'), /text\/plain/)
  assert.match((await get('/sitemap.xml')).headers.get('content-type'), /xml/)
})

test('compresses pages and scripts', async () => {
  const base = await start({ sinks: [] })
  const res = await fetch(`${base}/`, { headers: { 'Accept-Encoding': 'gzip' } })
  assert.equal(res.headers.get('content-encoding'), 'gzip')
})
