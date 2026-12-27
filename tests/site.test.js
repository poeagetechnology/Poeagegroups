// Checks the built output in dist/. Run `npm run build` first.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { brands } from '../src/data/brands.js'
import { brandExtras } from '../src/data/brand-extras.js'
import { testimonials } from '../src/data/testimonials.js'
import { highlight, search } from '../src/lib/search-index.js'
import { paginate } from '../src/lib/paginate.js'

const ORIGIN = 'https://www.poeage.com'
const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
const pages = urls.map((url) => {
  const path = url.slice(ORIGIN.length)
  const html = readFileSync(`dist${path}index.html`, 'utf8')
  const one = (re) => html.match(re)?.[1]?.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  return {
    path, url, html,
    body: html.slice(html.indexOf('<body')),
    title: one(/<title>([^<]*)<\/title>/),
    description: one(/<meta name="description" content="([^"]*)"/),
    canonical: one(/<link rel="canonical" href="([^"]*)"/),
    robots: one(/<meta name="robots" content="([^"]*)"/),
    ld: JSON.parse(html.match(/<script type="application\/ld\+json" id="ld">([\s\S]*?)<\/script>/)[1]),
  }
})
const text = (html) => html.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ')
const types = (p) => p.ld['@graph'].flatMap((n) => n['@type'])

test('sitemap lists every required route once', () => {
  assert.equal(new Set(urls).size, urls.length)
  const required = ['/', '/about-group/', '/our-companies/', '/industries/', '/leadership/', '/innovation/', '/insights/', '/careers/', '/contact/', '/privacy-policy/', '/terms-and-conditions/', '/cookie-policy/', ...['technology', 'builders', 'nexus', 'hub', 'web-services', 'it-solutions', 'digital-marketing', 'crm'].map((s) => `/companies/${s}/`)]
  for (const r of required) assert.ok(urls.includes(ORIGIN + r), r)
})

test('titles and descriptions are unique and a sensible length', () => {
  for (const key of ['title', 'description']) assert.equal(new Set(pages.map((p) => p[key])).size, pages.length, `duplicate ${key}`)
  for (const p of pages) {
    assert.ok(p.title.length >= 20 && p.title.length <= 60, `${p.path} title is ${p.title.length}: ${p.title}`)
    assert.ok(p.description.length >= 100 && p.description.length <= 165, `${p.path} description is ${p.description.length}`)
  }
})

test('canonicals are self-referencing and nothing is accidentally noindexed', () => {
  for (const p of pages) {
    assert.equal(p.canonical, p.url)
    assert.match(p.robots, /^index, follow/)
    assert.doesNotMatch(p.html, /noindex/)
  }
  assert.match(readFileSync('dist/404.html', 'utf8'), /name="robots" content="noindex/)
})

test('each page has one h1 and no skipped heading levels', () => {
  for (const p of pages) {
    const levels = [...p.body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1])
    assert.equal(levels.filter((l) => l === 1).length, 1, p.path)
    levels.forEach((l, i) => assert.ok(i === 0 || l <= levels[i - 1] + 1, `${p.path}: h${levels[i - 1]} then h${l}`))
  }
})

test('internal links and anchors resolve', () => {
  const byPath = new Map(pages.map((p) => [p.path, p]))
  for (const p of pages) for (const [, href] of p.body.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) continue
    const [path, hash] = href.split('#')
    const target = path ? byPath.get(path) : p
    assert.ok(target, `${p.path} links to missing ${href}`)
    if (hash) assert.ok(target.html.includes(`id="${hash}"`), `${p.path} links to missing anchor ${href}`)
  }
})

test('images exist, carry alt attributes and dimensions', () => {
  for (const p of pages) {
    for (const [tag] of p.body.matchAll(/<img [^>]*>/g)) {
      assert.match(tag, / alt="/, p.path)
      assert.match(tag, / width="\d+"/, p.path)
    }
    for (const [, set] of p.body.matchAll(/srcSet="([^"]+)"/gi)) for (const c of set.split(', ')) assert.ok(existsSync(`dist${c.split(' ')[0]}`), c)
    const og = p.html.match(/property="og:image" content="([^"]+)"/)[1]
    assert.ok(existsSync(`dist${og.slice(ORIGIN.length)}`), og)
  }
})

test('business content is in the HTML without JavaScript', () => {
  const home = text(pages.find((p) => p.path === '/').body)
  for (const b of brands) assert.ok(home.includes(b.name) && home.includes(b.summary), b.name)
  assert.ok(home.includes('Kavandhapadi') && home.includes('Gowrishankar Gunasekaran'))
  for (const p of pages) {
    assert.ok(text(p.body).split(' ').length > 250, `${p.path} is thin`)
    assert.doesNotMatch(p.body, /style="[^"]*opacity:\s*0[;"]/, `${p.path} hides content until scripts run`)
  }
})

test('every page links to all eight brands', () => {
  for (const p of pages) for (const b of brands) assert.ok(p.body.includes(`href="${b.path}"`), `${p.path} to ${b.slug}`)
})

test('structured data is consistent and makes no unverified claims', () => {
  for (const p of pages) {
    const graph = p.ld['@graph']
    const ids = new Set(JSON.stringify(graph).match(/"@id":"[^"]+","(?!@id)/g)?.map((s) => s.split('"')[3]))
    graph.forEach((n) => n['@id'] && ids.add(n['@id']))
    const visit = (v, key) => {
      if (Array.isArray(v)) return v.forEach((x) => visit(x, key))
      if (!v || typeof v !== 'object') return
      const keys = Object.keys(v)
      if (keys.length === 1 && keys[0] === '@id') assert.ok(ids.has(v['@id']) || pages.some((q) => JSON.stringify(q.ld).includes(`"@id":"${v['@id']}","`)), `${p.path}: ${key} points to unknown ${v['@id']}`)
      keys.forEach((k) => visit(v[k], k))
    }
    visit(graph)
    const all = JSON.stringify(graph)
    assert.doesNotMatch(all, /aggregateRating|"review"|FAQPage|subOrganization/, p.path)
    assert.doesNotMatch(all, /undefined|null/, p.path)
    for (const t of ['Organization', 'WebSite']) assert.ok(types(p).includes(t), `${p.path} lacks ${t}`)
    if (p.path !== '/') assert.ok(types(p).includes('BreadcrumbList'), p.path)
  }
  const has = (path, type) => assert.ok(types(pages.find((p) => p.path === path)).includes(type), `${path} lacks ${type}`)
  has('/contact/', 'LocalBusiness'); has('/contact/', 'ContactPage'); has('/about-group/', 'AboutPage')
  has('/leadership/', 'Person'); has('/companies/crm/', 'Service'); has(pages.find((p) => /\/insights\/.+/.test(p.path)).path, 'BlogPosting')
})

test('no invented proof appears on any page', () => {
  const banned = /testimonial|ISO certified|award-winning|\b\d+\+ (clients|customers|projects|employees)|20K|years of experience|market leader|world-class|100% (satisfaction|guarantee)/i
  for (const p of pages) assert.doesNotMatch(text(p.body), banned, p.path)
})

test('the Chennai e-office is never presented as a staffed branch', () => {
  const contact = text(pages.find((p) => p.path === '/contact/').body)
  assert.match(contact, /not a staffed walk-in office/)
  for (const p of pages) for (const n of p.ld['@graph']) if (n['@type'] === 'LocalBusiness') assert.equal(n.address.addressLocality, 'Erode')
})

test('every brand page has its own section order, hotspots and process', () => {
  const orders = Object.values(brandExtras).map((x) => x.order.join())
  assert.equal(new Set(orders).size, brands.length)
  for (const b of brands) {
    const x = brandExtras[b.slug], { body } = pages.find((p) => p.path === b.path)
    const at = [...x.order, 'enquiry'].map((id) => body.indexOf(` id="${id}"`))
    assert.ok(at.every((n, i) => n > 0 && (i === 0 || n > at[i - 1])), `${b.slug} sections: ${at}`)
    for (const h of x.hotspots) assert.ok(body.includes(h.label), h.label)
    if (x.order.includes('process')) for (const s of x.process) assert.ok(text(body).includes(s.title), s.title)
  }
})

test('site search finds real pages and nothing else', () => {
  const top = (q) => search(q)[0]?.url
  assert.equal(top('nexus'), '/companies/nexus/')
  assert.equal(top('contact'), '/contact/')
  assert.match(top('house construction'), /builders|house-construction/)
  assert.ok(search('robotcs').some((r) => r.url.startsWith('/companies/technology/')), 'one typing mistake is forgiven')
  assert.deepEqual(search('zzqqxx'), [])
  assert.deepEqual(search('   '), [])
  const known = new Map(pages.map((p) => [p.path, p]))
  for (const q of ['a', 'website', 'staffing', 'robot', 'crm', 'erode', 'seo', 'privacy', 'school', 'marketplace', 'backup']) for (const r of search(q)) {
    const [path, hash] = r.url.split('#')
    assert.ok(known.has(path), `${q}: ${r.url}`)
    if (hash) assert.ok(known.get(path).html.includes(`id="${hash}"`), `${q}: ${r.url}`)
  }
  assert.deepEqual(highlight('Poeage CRM (beta)', 'crm (').filter((p) => p.hit).map((p) => p.s), ['CRM'])
})

test('pagination stays in range', () => {
  const list = Array.from({ length: 20 }, (_, i) => i)
  assert.deepEqual(paginate(list, 3, 9), { items: [18, 19], current: 3, pages: 3 })
  assert.equal(paginate(list, 99, 9).current, 3)
  for (const bad of [0, -2, NaN]) assert.equal(paginate(list, bad, 9).current, 1)
  assert.deepEqual(paginate([], 1, 9), { items: [], current: 1, pages: 1 })
})

test('customer quotes appear only with recorded permission', () => {
  for (const t of testimonials) assert.ok(t.quote && t.name && t.permission, 'a quote needs a name and permission')
})

test('robots.txt, redirects and llms.txt', () => {
  const robots = readFileSync('dist/robots.txt', 'utf8')
  assert.match(robots, /^User-agent: \*\nAllow: \/$/m)
  assert.match(robots, /Sitemap: https:\/\/www\.poeage\.com\/sitemap\.xml/)
  assert.doesNotMatch(robots, /Disallow: \/$/m)
  for (const r of JSON.parse(readFileSync('vercel.json', 'utf8')).redirects) assert.ok(existsSync(`dist${r.destination}index.html`), r.destination)
  assert.match(readFileSync('dist/llms.txt', 'utf8'), /^# Poeage Group\n/)
})
