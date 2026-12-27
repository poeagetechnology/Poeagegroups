// Writes every route to static HTML with its own head, then sitemap.xml, robots.txt and llms.txt.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { SITE_URL, articlePath, articles, brandDetails, brands, group, groupFaqs, pages, render } from '../.ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')
const manifest = JSON.parse(readFileSync('dist/.vite/manifest.json', 'utf8'))
const env = { googleVerification: process.env.GOOGLE_SITE_VERIFICATION, bingVerification: process.env.BING_SITE_VERIFICATION }

const entry = Object.values(manifest).find((m) => m.isEntry)
const fonts = (entry.assets ?? []).filter((a) => a.endsWith('.woff2')).map((a) => `<link rel="preload" href="/${a}" as="font" type="font/woff2" crossorigin />`)

// Page chunks are preloaded so hydration does not wait for a second round trip.
function chunksFor(ids) {
  const seen = new Set()
  const visit = (key) => {
    const m = manifest[key]
    if (!m || m.isEntry || seen.has(m.file)) return
    seen.add(m.file)
    m.imports?.forEach(visit)
  }
  ids.forEach((id) => visit(id.split('#')[0]))
  if (ids.includes('src/pages/Article.jsx')) visit('src/data/articles/bodies.js')
  return [...seen].map((f) => `<link rel="modulepreload" href="/${f}" />`)
}

async function write(path, file) {
  const { html, head, seo, routeIds } = await render(path, env)
  if (seo.path !== path) throw new Error(`${path} declares itself as ${seo.path}`)
  const extra = [...fonts, ...chunksFor(routeIds)].join('\n    ')
  const out = template.replace('<!--head-->', () => `${head}\n    ${extra}`).replace('<!--app-->', () => html)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, out)
}

for (const p of pages) await write(p.path, `dist${p.path}index.html`)
await write('/404/', 'dist/404.html')

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${p.lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

// Supplementary experiment only. See docs/AEO-GEO-STRATEGY.md.
writeFileSync('dist/llms.txt', [
  `# ${group.name}`, '', `> ${group.description}`, '',
  `Founder: ${group.founder.prefix} ${group.founder.name}`, `Main office: ${group.offices.erode.mapQuery}`, `Contact: ${group.email}, ${group.phone}`, '',
  '## Brands', ...brands.map((b) => `- [${b.name}](${SITE_URL}${b.path}): ${brandDetails[b.slug].definition}`), '',
  '## Facts', ...groupFaqs.map((f) => `- ${f.q} ${f.a}`), '',
  '## Insights', ...articles.map((a) => `- [${a.title}](${SITE_URL}${articlePath(a)}): ${a.description}`), '',
].join('\n'))

rmSync('dist/.vite', { recursive: true })
console.log(`Prerendered ${pages.length} pages, plus 404, sitemap, robots and llms.txt`)
