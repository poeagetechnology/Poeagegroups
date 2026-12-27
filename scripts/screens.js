// Full-page review screenshots: node scripts/screens.js <width> <path> [path ...]
import { mkdirSync } from 'node:fs'
import { launch } from './browser.js'
const [width, ...paths] = process.argv.slice(2)
mkdirSync('reports', { recursive: true })
const browser = await launch()
try { for (const path of paths) {
  const page = await browser.newPage()
  await page.setViewport({ width: +width, height: 900 })
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  await page.goto('http://localhost:3000' + path, { waitUntil: 'load' })
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((i) => { i.loading = 'eager' })
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})))
  })
  await page.screenshot({ path: `reports/${width}${path.replaceAll('/', '_')}.png`, fullPage: true })
  await page.close()
}
} finally { await browser.close() }
