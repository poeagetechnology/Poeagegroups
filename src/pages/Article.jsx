import { Link, useLoaderData, useParams } from 'react-router'
import { articleBySlug, articlePath, articles } from '../data/articles/index.js'
import { brandBySlug } from '../data/brands.js'
import { brandDetails } from '../data/brand-details.js'
import { articleNode } from '../lib/schema.js'
import { serviceId } from '../lib/text.js'
import { useActiveStep } from '../hooks/useActiveStep.js'
import ShareLinks from '../components/ShareLinks.jsx'
import { Breadcrumbs, formatDate } from '../components/ui.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import Company3DCard from '../components/Company3DCard.jsx'
import RichText, { headingId } from '../components/RichText.jsx'

export async function loader({ params }) {
  if (!articleBySlug[params.slug]) throw new Response('Not found', { status: 404 })
  const { bodies } = await import('../data/articles/bodies.js')
  return bodies[params.slug]
}

const crumbsFor = (a) => [{ name: 'Insights', path: '/insights/' }, { name: a.title, path: articlePath(a) }]

export const handle = {
  seo: ({ params }) => {
    const a = articleBySlug[params.slug]
    if (!a) return { path: '/404/', title: 'Page not found | Poeage Group', description: 'This page does not exist.', noindex: true }
    return { path: articlePath(a), title: a.seoTitle, description: a.description, breadcrumbs: crumbsFor(a), image: a.brands[0], imageAlt: a.title, ogType: 'article', schema: [articleNode(a, articlePath(a))] }
  },
}

export { default as ErrorBoundary } from '../components/RouteError.jsx'

export function Component() {
  const { slug } = useParams()
  return <ArticlePage key={slug} slug={slug} />
}

function ArticlePage({ slug }) {
  const [ref, active] = useActiveStep('h2[data-toc]', '-15% 0px -70% 0px')
  const body = useLoaderData()
  const a = articleBySlug[slug]
  const headings = body.blocks.filter((b) => b.h).map((b) => b.h)
  const more = [...articles.filter((x) => x.slug !== slug && x.brands.some((b) => a.brands.includes(b))), ...articles.filter((x) => x.slug !== slug && !x.brands.some((b) => a.brands.includes(b)))].slice(0, 3)
  return (
    <>
      <article>
        <header className="wrap pt-8 pb-12 md:pt-10">
          <Breadcrumbs items={crumbsFor(a)} />
          <h1 className="title mt-10 max-w-4xl">{a.title}</h1>
          <p className="mt-6 text-slate-600">By Poeage Group. Published <time dateTime={a.published}>{formatDate(a.published)}</time>{a.updated !== a.published && <>, updated <time dateTime={a.updated}>{formatDate(a.updated)}</time></>}. {a.minutes} minute read.</p>
          <div className="mt-6"><ShareLinks title={a.title} path={articlePath(a)} /></div>
        </header>
        <div className="border-t border-line bg-white">
          <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-12 py-14 lg:grid-cols-[minmax(0,44rem)_1fr] lg:gap-24 lg:py-20">
            <div>
              <section aria-labelledby="short" className="mb-10 border-l-4 border-cyan pl-6">
                <h2 id="short" className="sub">In short</h2>
                <p className="mt-2 text-lg text-navy">{body.summary}</p>
              </section>
              <div ref={ref}><RichText blocks={body.blocks} /></div>
              {body.references.length > 0 && (
                <section aria-labelledby="refs" className="mt-14 border-t border-line pt-8">
                  <h2 id="refs" className="sub">References</h2>
                  <ul className="mt-4 space-y-2 text-base">{body.references.map((r) => <li key={r.url}><a href={r.url} className="link" rel="noopener">{r.label}</a></li>)}</ul>
                </section>
              )}
            </div>
            <aside className="space-y-12 lg:sticky lg:top-28 lg:self-start">
              <nav aria-label="On this page" className="hidden lg:block">
                <h2 className="text-base font-bold">On this page</h2>
                <ul className="mt-3 space-y-2 text-base">{headings.map((h, i) => <li key={h}><a href={`#${headingId(h)}`} aria-current={i === active ? 'true' : undefined} className="block border-l-2 border-line pl-4 text-slate-700 transition-colors hover:text-blue aria-[current=true]:border-electric aria-[current=true]:font-semibold aria-[current=true]:text-navy">{h}</a></li>)}</ul>
              </nav>
              <div>
                <h2 className="mb-4 text-base font-bold">Related brand</h2>
                <Company3DCard brand={brandBySlug[a.brands[0]]} />
                <h2 className="mt-8 text-base font-bold">Related services</h2>
                <ul className="mt-3 space-y-1.5 text-base">{brandDetails[a.brands[0]].services.slice(0, 4).map((s) => <li key={s.name}><Link to={`${brandBySlug[a.brands[0]].path}#${serviceId(s.name)}`} className="link">{s.name}</Link></li>)}</ul>
                {a.brands[1] && <p className="mt-4 text-base">See also <Link to={brandBySlug[a.brands[1]].path} className="link">{brandBySlug[a.brands[1]].name}</Link></p>}
              </div>
            </aside>
          </div>
        </div>
      </article>
      <section className="section" aria-labelledby="more"><div className="wrap"><h2 id="more" className="heading mb-10">More insights</h2><div className="grid gap-10 md:grid-cols-3 md:gap-8">{more.map((x) => <ArticleCard key={x.slug} article={x} />)}</div></div></section>
    </>
  )
}
