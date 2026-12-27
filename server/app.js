import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import compression from 'compression'
import express from 'express'
import { enquiryRouter } from './enquiry.js'

const root = fileURLToPath(new URL('..', import.meta.url))

export function createApp({ sinks, env = process.env, limit, serveSite = true }) {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', Number(env.TRUST_PROXY ?? 1))
  app.use(compression())
  app.use('/api/enquiry', enquiryRouter({ sinks, env, limit }))
  app.use('/api', (_req, res) => res.status(404).json({ ok: false }))

  if (serveSite) {
    // vercel.json is the single source for redirects and headers on every host.
    const { redirects, headers } = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
    const dist = join(root, 'dist')
    const moved = new Map(redirects.map((r) => [r.source, r.destination]))
    const rules = headers.map((h) => ({ test: new RegExp(`^${h.source}$`), headers: h.headers }))
    app.use((req, res, next) => {
      for (const rule of rules) if (rule.test.test(req.path)) for (const h of rule.headers) res.setHeader(h.key, h.value)
      const to = moved.get(req.path.replace(/\/$/, ''))
      return to ? res.redirect(301, to) : next()
    })
    app.use(express.static(dist, {
      cacheControl: false,
      setHeaders: (res, path) => { if (!res.getHeader('Cache-Control')) res.setHeader('Cache-Control', path.endsWith('.html') ? 'public, max-age=0, must-revalidate' : 'public, max-age=86400') },
    }))
    app.use((_req, res) => {
      const page = join(dist, '404.html')
      return existsSync(page) ? res.status(404).sendFile(page) : res.status(404).type('text').send('Not found')
    })
  }
  app.use((err, _req, res, _next) => {
    const status = err.status >= 400 && err.status < 500 ? err.status : 500
    if (status === 500) console.error('[server]', err)
    res.status(status).json({ ok: false, message: status === 500 ? 'Something went wrong.' : 'The request was not valid.' })
  })
  return app
}
