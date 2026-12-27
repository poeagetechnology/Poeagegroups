import { createApp } from './app.js'
import { createSinks } from './sinks.js'

const sinks = await createSinks()
if (!sinks.length) console.warn('[enquiry] No database or email configured. The contact form will report that it cannot send.')
const port = Number(process.env.PORT || 3000)
const server = createApp({ sinks }).listen(port, () => console.log(`Poeage Group website on http://localhost:${port} (enquiries: ${sinks.map((s) => s.name).join(', ') || 'none'})`))
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => server.close(() => process.exit(0)))
