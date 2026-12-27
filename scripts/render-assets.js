// Renders every 3D scene to transparent AVIF/WebP posters, then the social images and icons.
// Run after changing a model: npm run assets:render [scene ...]
import { mkdirSync, writeFileSync } from 'node:fs'
import { createServer } from 'vite'
import sharp from 'sharp'
import { launch } from './browser.js'
import { brands } from '../src/data/brands.js'

const all = ['ecosystem', 'industry', 'globe', 'innovation', ...brands.map((b) => b.slug)]
const scenes = process.argv.slice(2).length ? process.argv.slice(2) : all
for (const d of ['public/3d', 'public/og']) mkdirSync(d, { recursive: true })

const server = await createServer({ server: { port: 5199, strictPort: true }, logLevel: 'error' })
await server.listen()
const browser = await launch()
const base = 'http://localhost:5199/scripts/capture/index.html'

const t0 = Date.now()
const log = (...a) => console.log(`${((Date.now() - t0) / 1000).toFixed(1)}s`, ...a)

async function shot(query, viewport, transparent) {
  const page = await browser.newPage()
  page.on('pageerror', (e) => console.error(query, String(e)))
  await page.setViewport(viewport)
  await page.goto(`${base}?${query}`)
  await page.waitForFunction('window.__ready === true', { timeout: 20000, polling: 100 })
  await page.evaluate(() => document.fonts.ready)
  const png = await page.screenshot({ omitBackground: transparent })
  await page.close()
  return png
}

async function inBatches(items, size, fn) {
  for (let i = 0; i < items.length; i += size) await Promise.all(items.slice(i, i + size).map(fn))
}

try {
  await inBatches(scenes, 3, async (id) => {
    const png = await shot(`scene=${id}`, { width: 1200, height: 900, deviceScaleFactor: 1 }, true)
    log('captured', id)
    await Promise.all([480, 800, 1200].flatMap((w) => [
      sharp(png).resize(w).webp({ quality: 80, alphaQuality: 90 }).toFile(`public/3d/${id}-${w}.webp`),
      sharp(png).resize(w).avif({ quality: 58, effort: 4 }).toFile(`public/3d/${id}-${w}.avif`),
    ]))
    log('scene', id)
  })
  const cards = scenes.filter((s) => s !== 'globe' && s !== 'industry').map((s) => (s === 'ecosystem' ? 'home' : s))
  // One at a time: background tabs without animation get no frames, which stalls screenshots.
  await inBatches(cards, 1, async (id) => {
    const png = await shot(`og=${id}`, { width: 1200, height: 630 }, false)
    await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/og/${id}.jpg`)
    log('card', id)
  })
  const mark = (s) => sharp('public/mark.svg', { density: 300 }).resize(s, s).png().toBuffer()
  for (const [name, s] of [['icon-192', 192], ['icon-512', 512]]) writeFileSync(`public/${name}.png`, await mark(s))
  writeFileSync('public/apple-touch-icon.png', await sharp(await mark(180)).flatten({ background: '#1036d8' }).png().toBuffer())
  // An .ico file is a small header followed by the PNG itself.
  const ico = await mark(48)
  const head = Buffer.alloc(22)
  head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 48; head[7] = 48
  head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(ico.length, 14); head.writeUInt32LE(22, 18)
  writeFileSync('public/favicon.ico', Buffer.concat([head, ico]))
} finally {
  await browser.close()
  await server.close()
}
