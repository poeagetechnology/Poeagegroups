// Local search over the published content of this website. Loaded only when search opens.
import { brands } from '../data/brands.js'
import { brandDetails } from '../data/brand-details.js'
import { industries } from '../data/industries.js'
import { articles, articlePath } from '../data/articles/index.js'
import { groupFaqs, jobs } from '../data/company.js'
import { innovationAreas } from '../data/innovation.js'
import { serviceId } from './text.js'

const pages = [
  ['About Poeage Group', '/about-group/', 'Vision, mission, values, history and locations', 'company profile story'],
  ['Our companies', '/our-companies/', 'All eight brands compared', 'brands group'],
  ['Industries', '/industries/', 'Which brand helps in which industry', 'sectors'],
  ['Innovation', '/innovation/', 'Robotics, AI and products, with the stage of each', 'research development'],
  ['Leadership', '/leadership/', 'Mr. Gowrishankar Gunasekaran, Founder', 'founder ceo owner managing director'],
  ['Insights', '/insights/', 'Practical guides for business owners', 'blog articles news'],
  ['Careers', '/careers/', 'Vacancies and how to introduce yourself', 'jobs hiring vacancy'],
  ['Contact', '/contact/', 'Phone, email, office address and enquiry form', 'address location phone map directions erode chennai'],
  ['Privacy policy', '/privacy-policy/', 'How your details are used', ''],
  ['Terms and conditions', '/terms-and-conditions/', 'Terms for using this website', ''],
  ['Cookie policy', '/cookie-policy/', 'Cookies and browser storage', ''],
]

const entries = [
  ...brands.map((b) => ({ type: 'Brands', title: b.name, text: b.summary, url: b.path, extra: b.category, boost: 3 })),
  ...brands.flatMap((b) => brandDetails[b.slug].services.map((s) => ({ type: 'Services', title: s.name, text: `${b.name}. ${s.text}`, url: `${b.path}#${serviceId(s.name)}`, extra: '', boost: 1.5 }))),
  ...industries.map((i) => ({ type: 'Industries', title: i.name, text: i.summary, url: `/industries/#${i.slug}`, extra: i.text, boost: 1 })),
  ...innovationAreas.map((a) => ({ type: 'Innovation', title: a.title, text: a.text, url: `/innovation/#${a.id}`, extra: a.stage, boost: 0.8 })),
  ...articles.map((a) => ({ type: 'Insights', title: a.title, text: a.description, url: articlePath(a), extra: `${a.category} ${a.keyword}`, boost: 1.2 })),
  ...pages.map(([title, url, text, extra]) => ({ type: 'Pages', title, text, url, extra, boost: 1.5 })),
  ...jobs.map((j) => ({ type: 'Vacancies', title: j.title, text: j.summary, url: `/careers/${j.slug}/`, extra: j.location, boost: 2 })),
  ...groupFaqs.map((f) => ({ type: 'Questions', title: f.q, text: f.a, url: f.link.to, extra: '', boost: 0.7 })),
  ...brands.flatMap((b) => brandDetails[b.slug].faqs.map((f) => ({ type: 'Questions', title: f.q, text: f.a, url: `${b.path}#faq`, extra: b.name, boost: 0.6 }))),
].map((e) => ({ ...e, t: words(e.title), x: words(e.extra), b: words(e.text) }))

function words(s) { return s.toLowerCase().normalize('NFKD').split(/[^\p{L}\p{N}]+/u).filter(Boolean) }

// True when two words differ by one insertion, deletion, swap or substitution.
function near(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  const ra = a.slice(i), rb = b.slice(i)
  return ra.slice(1) === rb.slice(1) || ra === rb.slice(1) || ra.slice(1) === rb || (ra[0] === rb[1] && ra[1] === rb[0] && ra.slice(2) === rb.slice(2))
}

function scoreWord(q, e, last) {
  const hit = (list) => (list.includes(q) ? 3 : list.some((w) => w.startsWith(q) && (last || q.length > 2)) ? 2 : 0)
  const direct = hit(e.t) * 4 + hit(e.x) * 1.5 + hit(e.b)
  if (direct || q.length < 5) return direct
  return [...e.t, ...e.x].some((w) => near(q, w)) ? 2 : 0
}

const STOP = new Set(['a', 'an', 'the', 'of', 'in', 'for', 'to', 'and', 'is', 'do', 'i', 'my', 'poeage'])

export function search(query) {
  const all = words(query)
  const q = all.filter((w) => !STOP.has(w))
  const terms = q.length ? q : all
  if (!terms.length) return []
  const scored = entries.map((e) => {
    const parts = terms.map((w, i) => scoreWord(w, e, i === terms.length - 1))
    const found = parts.filter(Boolean).length
    return { e, found, score: parts.reduce((a, b) => a + b, 0) * e.boost }
  }).filter((r) => r.found)
  const best = Math.max(0, ...scored.map((r) => r.found))
  const count = {}
  return scored.filter((r) => r.found === best).sort((a, b) => b.score - a.score)
    .filter((r) => (count[r.e.type] = (count[r.e.type] ?? 0) + 1) <= 4).slice(0, 12)
    .map(({ e }) => ({ type: e.type, title: e.title, text: e.text, url: e.url }))
}

// Splits text into plain and matching runs for highlighting.
export function highlight(text, query) {
  const terms = words(query).filter((w) => w.length > 1).sort((a, b) => b.length - a.length)
  if (!terms.length) return [{ s: text }]
  return text.split(new RegExp(`(?<![\\p{L}\\p{N}])(${terms.join('|')})`, 'giu')).map((s, i) => ({ s, hit: i % 2 === 1 })).filter((p) => p.s)
}
