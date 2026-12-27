import { useEffect, useRef } from 'react'
import { useParams } from 'react-router'
import { PhoneCall } from 'lucide-react'
import { group, registeredCompany } from '../config/site.js'
import { brandBySlug } from '../data/brands.js'
import { brandDetails } from '../data/brand-details.js'
import { brandExtras } from '../data/brand-extras.js'
import { articles } from '../data/articles/index.js'
import { brandNode, legalCompany, serviceNodes } from '../lib/schema.js'
import { scrollBehavior } from '../lib/motion.js'
import { short } from '../lib/text.js'
import { track } from '../lib/analytics.js'
import { useActiveStep } from '../hooks/useActiveStep.js'
import { Breadcrumbs, Button, Faq } from '../components/ui.jsx'
import { Magnetic, StickyCTA } from '../components/interactions.jsx'
import * as Section from '../components/brand-sections.jsx'
import Interactive3DViewer from '../components/Interactive3DViewer.jsx'
import Company3DCard from '../components/Company3DCard.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import EnquirySection from '../components/EnquirySection.jsx'
import SignalLoop from '../components/signature/SignalLoop.jsx'
import BuildStages from '../components/signature/BuildStages.jsx'
import BriefBuilder from '../components/signature/BriefBuilder.jsx'
import MarketJourney from '../components/signature/MarketJourney.jsx'
import DevicePreview from '../components/signature/DevicePreview.jsx'
import RiskCheck from '../components/signature/RiskCheck.jsx'
import CostCalculator from '../components/signature/CostCalculator.jsx'
import PipelineDemo from '../components/signature/PipelineDemo.jsx'

const signature = {
  technology: [SignalLoop, 'How it works'],
  builders: [BuildStages, 'Build stages'],
  nexus: [BriefBuilder, 'Brief builder'],
  hub: [MarketJourney, 'Order journey'],
  'web-services': [DevicePreview, 'Page test'],
  'it-solutions': [RiskCheck, 'IT check'],
  'digital-marketing': [CostCalculator, 'Cost calculator'],
  crm: [PipelineDemo, 'Try the pipeline'],
}
const labels = { about: 'Overview', services: 'Services', process: 'Process', outputs: 'What you get', uses: 'When to call', industries: 'Industries', why: 'Why us', faq: 'Questions' }

export function loader({ params }) {
  if (!brandBySlug[params.slug]) throw new Response('Not found', { status: 404 })
  return null
}

const crumbsFor = (b) => [{ name: 'Our companies', path: '/our-companies/' }, { name: b.name, path: b.path }]

export const handle = {
  seo: ({ params }) => {
    const b = brandBySlug[params.slug]
    if (!b) return { path: '/404/', title: 'Page not found | Poeage Group', description: 'This page does not exist.', noindex: true }
    const d = brandDetails[b.slug]
    return {
      path: b.path, title: d.seo.title, description: d.seo.description, breadcrumbs: crumbsFor(b), dark: brandExtras[b.slug].hero === 'dark',
      image: b.slug, imageAlt: `${b.name}, ${b.category}`, about: b.slug,
      schema: [brandNode(b.slug, d), ...(b.slug === registeredCompany.brand ? [legalCompany()] : []), ...serviceNodes(b.slug, d)],
    }
  },
}

export { default as ErrorBoundary } from '../components/RouteError.jsx'

function Hero({ b, d, x, tint }) {
  const dark = x.hero === 'dark', stack = x.hero === 'stack', plan = x.hero === 'plan', reverse = x.hero === 'reverse'
  const grid = stack ? 'justify-items-center text-center' : `lg:grid-cols-2 lg:gap-12 ${plan ? 'lg:grid-cols-[1.15fr_1fr]' : ''}`
  return (
    <section style={dark ? undefined : { background: tint }} className={`under-header ${dark ? 'on-dark bg-abyss text-slate-300' : ''}`} aria-labelledby="brand-title">
      <div className={plan ? 'blueprint' : ''}>
        <div className="wrap pt-6"><Breadcrumbs items={crumbsFor(b)} dark={dark} /></div>
        <div className={`wrap grid items-center gap-8 pt-8 pb-12 lg:pb-16 ${grid}`}>
          <div className={`${reverse ? 'lg:order-2' : ''} ${stack ? 'max-w-3xl' : ''}`}>
            <h1 id="brand-title">
              <span className={plan || stack ? 'display block' : 'title block'}>{b.name}</span>
              <span className={`mt-4 block font-sans text-lg font-medium tracking-normal ${dark ? 'text-cyan' : 'text-slate-700'}`}>{b.category}</span>
            </h1>
            <p className={`mt-7 font-display text-[1.6rem] leading-snug font-semibold tracking-tight text-balance ${dark ? 'text-white' : 'text-navy'}`}>{d.heading}</p>
            <p className={`mt-5 text-lg leading-relaxed ${stack ? 'mx-auto max-w-2xl' : 'max-w-xl'} ${dark ? '' : 'text-slate-700'}`}>{b.summary}</p>
            <div className={`mt-8 flex flex-wrap gap-3 ${stack ? 'justify-center' : ''}`}>
              <Magnetic><Button to="#enquiry" variant={dark ? 'light' : 'primary'}>Enquire with {short(b)}</Button></Magnetic>
              <Button to="#signature" variant={dark ? 'ghost' : 'outline'}>{signature[b.slug][1]}</Button>
            </div>
          </div>
          <Interactive3DViewer scene={b.slug} alt={b.model} hotspots={x.hotspots} dark={dark} sizes={stack ? '(min-width: 1024px) 760px, 92vw' : '(min-width: 1024px) 640px, 92vw'} className={stack ? 'w-full max-w-3xl' : 'w-full min-w-0'} />
        </div>
      </div>
    </section>
  )
}

function SectionNav({ items, active }) {
  const list = useRef(null)
  useEffect(() => {
    const el = list.current, a = el.children[active]
    el.scrollTo({ left: a.offsetLeft - el.clientWidth / 2 + a.offsetWidth / 2, behavior: scrollBehavior() })
  }, [active])
  return (
    <nav aria-label="On this page" className="no-print sticky top-(--header) z-(--z-sticky) border-b border-line bg-white/90 backdrop-blur">
      <ul ref={list} className="wrap relative flex gap-7 overflow-x-auto [scrollbar-width:none]">
        {items.map(([id, label], i) => <li key={id} className="shrink-0"><a href={`#${id}`} aria-current={i === active ? 'true' : undefined} className="flex min-h-12 items-center border-b-2 border-transparent font-medium text-slate-600 transition-colors hover:text-blue aria-[current=true]:border-electric aria-[current=true]:text-navy">{label}</a></li>)}
      </ul>
    </nav>
  )
}

function BrandPage({ slug }) {
  const b = brandBySlug[slug], d = brandDetails[slug], x = brandExtras[slug]
  const [ref, active] = useActiveStep('[data-section]')
  const tint = `color-mix(in srgb, ${b.accent} 11%, #f8fafc)`
  const site = slug === registeredCompany.brand ? registeredCompany.url : d.publicUrl
  const props = { b, d, x, tint, site }
  const Tool = signature[slug][0]
  const views = { about: Section.About, services: Section.Services, process: Section.Process, outputs: Section.Outputs, uses: Section.Uses, industries: Section.Industries, why: Section.Why }
  let white = false
  const blocks = x.order.map((id) => {
    if (id === 'signature') return <div key={id} id={id} data-section><Tool /></div>
    const dark = id === 'why' && x.why === 'dark'
    if (!dark) white = !white
    const View = views[id]
    return (
      <section key={id} id={id} data-section aria-labelledby={`${id}-title`} className={`section ${dark ? 'on-dark bg-navy text-slate-300' : white ? 'bg-white' : 'bg-paper'}`}>
        {id === 'faq'
          ? <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><h2 id="faq-title" className="heading">Common questions</h2><Faq items={d.faqs} /></div>
          : <View {...props} />}
      </section>
    )
  })
  const nav = [...x.order.map((id) => [id, id === 'signature' ? signature[slug][1] : id === 'outputs' && d.products ? 'Products' : labels[id]]), ['enquiry', 'Enquire']]
  const related = articles.filter((a) => a.brands.includes(slug)).slice(0, 3)
  return (
    <>
      <Hero {...props} />
      <div ref={ref}>
        <SectionNav items={nav} active={active} />
        {blocks}
        <div data-section className="border-t border-line bg-wash">
          <EnquirySection title={`Talk to ${b.name}`} type="service" brand={slug} subjects={d.services.map((s) => s.name)}>
            <p>Tell us what you need, where it is and when you would like to start. A few plain sentences are enough.</p>
          </EnquirySection>
        </div>
      </div>
      <section className="section bg-white" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title" className="heading">Related Poeage brands</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.related.map((r) => <li key={r.slug}><Company3DCard brand={brandBySlug[r.slug]} note={`Useful for ${r.why}.`} /></li>)}
          </ul>
          {related.length > 0 && (
            <>
              <h2 className="heading mt-20">Related insights</h2>
              {related.length === 1
                ? <div className="mt-10"><ArticleCard article={related[0]} wide /></div>
                : <div className={`mt-10 grid gap-10 md:gap-8 ${related.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>{related.map((a) => <ArticleCard key={a.slug} article={a} />)}</div>}
            </>
          )}
        </div>
      </section>
      <StickyCTA target="enquiry">
        <Button to="#enquiry" className="flex-1">Enquire</Button>
        <a href={`tel:${group.phoneHref}`} onClick={() => track('contact_click', { method: 'phone', place: 'sticky' })} aria-label="Call Poeage Group" className="inline-flex size-12 items-center justify-center rounded-control text-navy ring-1 ring-slate-400"><PhoneCall aria-hidden="true" className="size-5" /></a>
      </StickyCTA>
    </>
  )
}

export function Component() {
  const { slug } = useParams()
  return <BrandPage key={slug} slug={slug} />
}
