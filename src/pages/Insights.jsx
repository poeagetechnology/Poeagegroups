import { useEffect, useId, useState } from 'react'
import { Link, useNavigationType, useSearchParams } from 'react-router'
import { Search } from 'lucide-react'
import { articles, articlePath, categories } from '../data/articles/index.js'
import { brandBySlug } from '../data/brands.js'
import { itemList } from '../lib/schema.js'
import { paginate } from '../lib/paginate.js'
import { PageHeader } from '../components/ui.jsx'
import ArticleCard from '../components/ArticleCard.jsx'

const crumbs = [{ name: 'Insights', path: '/insights/' }]
export const handle = {
  seo: () => ({
    path: '/insights/', breadcrumbs: crumbs, pageType: 'CollectionPage',
    title: 'Insights: Guides for Business Owners | Poeage Group',
    description: 'Practical articles from Poeage Group on e-commerce rules, contract staffing, robotics, construction quotations, CRM and search, written for business owners.',
    schema: [itemList('Poeage Group insights', articles.map((a) => ({ name: a.title, path: articlePath(a) })))],
  }),
}

const PER_PAGE = 9
const used = categories.filter((c) => articles.some((a) => a.category === c))
const none = new URLSearchParams()

export function Component() {
  const id = useId()
  const [url, setUrl] = useSearchParams()
  // The published HTML shows every article. A filter in the address is applied after loading.
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  // The address updates a moment after each key press, so the typed text lives here and the
  // address follows it. Only arriving, or going back, reads the text from the address.
  const how = useNavigationType()
  const [q, setQ] = useState('')
  useEffect(() => { if (how !== 'REPLACE') setQ(url.get('q') ?? '') }, [url, how])
  const params = ready ? url : none
  const cat = used.includes(params.get('category')) ? params.get('category') : 'All'
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  const found = articles.filter((a) => (cat === 'All' || a.category === cat) && terms.every((t) => `${a.title} ${a.description} ${a.category} ${a.keyword} ${a.brands.map((b) => brandBySlug[b].name).join(' ')}`.toLowerCase().includes(t)))
  const { items, current, pages } = paginate(found, Number(params.get('page')), PER_PAGE)
  const change = (next) => {
    if ('q' in next) setQ(next.q)
    const p = new URLSearchParams(url)
    p.delete('page')
    for (const [k, v] of Object.entries(next)) if (v) p.set(k, v); else p.delete(k)
    setUrl(p, { replace: true, preventScrollReset: true })
  }
  const pageLink = (n) => { const p = new URLSearchParams(params); p.set('page', n); return `?${p}` }
  const [first, ...rest] = items
  return (
    <>
      <PageHeader crumbs={crumbs} title="Insights"><p>Practical guides for people who run businesses: rules that are changing, decisions that cost money and questions worth asking first.</p></PageHeader>
      <div className="wrap pb-24">
        <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {['All', ...used].map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => change({ category: c === 'All' ? '' : c })} className={`min-h-11 rounded-full px-5 text-base font-medium transition-colors ${cat === c ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-line hover:ring-navy'}`}>{c}</button>)}
          </div>
          <div className="relative lg:w-72 lg:shrink-0">
            <label htmlFor={id} className="sr-only">Search the articles</label>
            <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-slate-500" />
            <input id={id} type="search" value={q} onChange={(e) => change({ q: e.target.value })} placeholder="Search the articles" className="field pl-12!" />
          </div>
        </div>
        <p role="status" className="mt-6 text-slate-600">{ready && (q || cat !== 'All') ? `${found.length} ${found.length === 1 ? 'article' : 'articles'} found` : `${articles.length} articles`}</p>
        {first ? (
          <>
            <div className="mt-6"><ArticleCard article={first} wide heading="h2" /></div>
            {rest.length > 0 && <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{rest.map((a) => <ArticleCard key={a.slug} article={a} heading="h2" />)}</div>}
          </>
        ) : (
          <div className="py-16"><h2 className="heading">Nothing matches that search</h2><p className="mt-3 text-slate-700">Try a broader word, or go back to the full list.</p><button type="button" onClick={() => change({ q: '', category: '' })} className="link mt-4 min-h-11">Show all articles</button></div>
        )}
        {pages > 1 && (
          <nav aria-label="Pages" className="mt-16 flex justify-center gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => <Link key={n} to={pageLink(n)} aria-current={n === current ? 'page' : undefined} aria-label={`Page ${n}`} className="inline-flex size-12 items-center justify-center rounded-full bg-white font-semibold text-navy ring-1 ring-line hover:ring-navy aria-[current=page]:bg-navy aria-[current=page]:text-white">{n}</Link>)}
          </nav>
        )}
      </div>
    </>
  )
}
