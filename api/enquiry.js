// Vercel function. Static files are served by the platform, so only the API is mounted.
import { createApp } from '../server/app.js'
import { createSinks } from '../server/sinks.js'

export default createApp({ sinks: await createSinks(), serveSite: false })
