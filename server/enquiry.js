import express from 'express'
import { rateLimit } from 'express-rate-limit'
import { validateEnquiry } from '../src/lib/validate-enquiry.js'

const MIN_FILL_MS = 2000

async function turnstileOk(token, secret) {
  if (!secret) return true
  if (typeof token !== 'string' || !token) return false
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body: new URLSearchParams({ secret, response: token }), signal: AbortSignal.timeout(5000),
  })
  return (await res.json()).success === true
}

function sameOrigin(req) {
  const origin = req.get('origin')
  if (!origin) return true
  try { return new URL(origin).host === (req.get('x-forwarded-host') ?? req.get('host')) } catch { return false }
}

export function enquiryRouter({ sinks, env = process.env, limit = 5 }) {
  const router = express.Router()
  const wantsHtml = (req) => !req.is('application/json')
  const reply = (req, res, status, body) => (wantsHtml(req) && status !== 429
    ? res.status(status).type('text').send(body.ok ? 'Your message has been sent. Thank you.' : `Your message was not sent. ${Object.values(body.errors ?? {}).join(' ') || body.message || ''} Please go back and try again.`)
    : res.status(status).json(body))

  router.post('/',
    rateLimit({ windowMs: 10 * 60 * 1000, limit, standardHeaders: 'draft-8', legacyHeaders: false, message: { ok: false, message: 'Too many messages from this connection. Please try again later.' } }),
    express.json({ limit: '20kb' }),
    express.urlencoded({ extended: false, limit: '20kb' }),
    async (req, res) => {
      const body = req.body ?? {}
      const elapsed = Number(body.elapsed)
      const tooFast = Number.isFinite(elapsed) && elapsed < MIN_FILL_MS
      if (!sameOrigin(req) || body.website || tooFast) return reply(req, res, 400, { ok: false, message: 'The message looked automated.' })
      const { value, errors } = validateEnquiry(body)
      if (Object.keys(errors).length) return reply(req, res, 422, { ok: false, errors })
      if (!(await turnstileOk(body['cf-turnstile-response'], env.TURNSTILE_SECRET_KEY).catch(() => false))) return reply(req, res, 400, { ok: false, message: 'The spam check did not pass.' })
      if (!sinks.length) {
        console.error('[enquiry] rejected: set DATABASE_URL or SMTP settings')
        return reply(req, res, 503, { ok: false, message: 'The form is not available right now.' })
      }
      const page = typeof body.page === 'string' && /^\/[\w\-/]{0,200}$/.test(body.page) ? body.page : ''
      const results = await Promise.allSettled(sinks.map((s) => s.save({ ...value, page })))
      results.forEach((r, i) => { if (r.status === 'rejected') console.error(`[enquiry] ${sinks[i].name} failed:`, r.reason?.message) })
      const saved = results.some((r) => r.status === 'fulfilled')
      return reply(req, res, saved ? 200 : 502, { ok: saved, ...(saved ? {} : { message: 'The message could not be saved.' }) })
    })
  return router
}
