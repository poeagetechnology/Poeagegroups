import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { industryBySlug } from '../data/industries.js'
import { serviceId } from '../lib/text.js'
import { Carousel, ExpandableCard, Tabs } from './interactions.jsx'
import Reveal from './Reveal.jsx'

function ServiceDetail({ s, b }) {
  return (
    <div className="max-w-2xl">
      <h3 className="heading">{s.name}</h3>
      <p className="lead mt-4">{s.text}</p>
      <p className="mt-6"><a href="#enquiry" className="link">Ask {b.name} about this</a></p>
    </div>
  )
}

const serviceLayouts = {
  tabs: ({ d, b }) => <Tabs label="Services" vertical items={d.services.map((s) => ({ label: s.name, anchor: serviceId(s.name), content: <ServiceDetail s={s} b={b} /> }))} />,
  hTabs: ({ d, b }) => <Tabs label="Services" items={d.services.map((s) => ({ label: s.name, anchor: serviceId(s.name), content: <ServiceDetail s={s} b={b} /> }))} />,
  index: ({ d }) => (
    <ul className="border-t border-line">
      {d.services.map((s) => (
        <li key={s.name} id={serviceId(s.name)} className="group grid scroll-mt-16 gap-x-12 gap-y-2 border-b border-line py-7 transition-colors duration-300 hover:border-electric md:grid-cols-2 md:items-baseline">
          <h3 className="heading transition-transform duration-500 ease-out-soft md:group-hover:translate-x-3">{s.name}</h3>
          <p className="text-slate-700">{s.text}</p>
        </li>
      ))}
    </ul>
  ),
  cards: ({ d }) => <div className="grid items-start gap-4 md:grid-cols-2">{d.services.map((s, i) => <ExpandableCard key={s.name} title={s.name} id={serviceId(s.name)} open={i < 2}><p>{s.text}</p></ExpandableCard>)}</div>,
  carousel: ({ d, tint }) => (
    <Carousel label="Services" itemWidth="min(23rem, 82vw)" header={<p className="lead max-w-xl">Swipe or use the arrows to see each part of the platform.</p>}>
      {d.services.map((s) => <li key={s.name} id={serviceId(s.name)} className="flex min-h-64 scroll-mt-16 flex-col justify-end rounded-panel p-8" style={{ background: tint }}><h3 className="heading">{s.name}</h3><p className="mt-3 text-slate-700">{s.text}</p></li>)}
    </Carousel>
  ),
  bento: ({ d, tint }) => (
    <ul className="grid gap-4 md:grid-cols-6">
      {d.services.map((s, i) => {
        const wide = i === 0 || i === 3
        return <li key={s.name} id={serviceId(s.name)} className={`scroll-mt-16 rounded-panel p-7 md:p-9 ${wide ? 'md:col-span-4' : i > 3 ? 'md:col-span-3' : 'md:col-span-2'} ${i === 0 ? 'on-dark bg-blue text-blue-50' : i === 3 ? '' : 'bg-white ring-1 ring-line'}`} style={i === 3 ? { background: tint } : undefined}><h3 className={wide ? 'heading' : 'sub'}>{s.name}</h3><p className={`mt-3 max-w-lg ${i === 0 ? '' : 'text-slate-700'}`}>{s.text}</p></li>
      })}
    </ul>
  ),
  rows: ({ d }) => (
    <dl className="grid gap-x-14 md:grid-cols-2">
      {d.services.map((s) => <div key={s.name} id={serviceId(s.name)} className="scroll-mt-16 border-t border-line py-6"><dt className="sub font-display text-navy">{s.name}</dt><dd className="mt-2 text-slate-700">{s.text}</dd></div>)}
    </dl>
  ),
}

export function Services({ b, d, x, tint }) {
  const Layout = serviceLayouts[x.services]
  return (
    <div className="wrap">
      <h2 id="services-title" className="title mb-12 max-w-3xl">Services</h2>
      <Layout b={b} d={d} tint={tint} />
    </div>
  )
}

export function About({ b, d, site }) {
  return (
    <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
      <h2 id="about-title" className="heading">What is {b.name}?</h2>
      <div>
        <p className="lead text-navy">{d.definition}</p>
        {d.intro.map((p) => <p key={p} className="mt-5 max-w-2xl text-slate-700">{p}</p>)}
        {site && <p className="mt-6"><a href={site} className="link inline-flex items-center gap-1" rel="noopener">Visit the {b.name} website<ArrowUpRight aria-hidden="true" className="size-4" /></a></p>}
      </div>
    </div>
  )
}

export function Process({ x }) {
  const line = x.flow === 'line'
  return (
    <div className="wrap">
      <h2 id="process-title" className="title max-w-3xl">{x.processTitle}</h2>
      {line ? (
        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-0">
          {x.process.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="relative border-l-2 border-electric/30 pl-6 md:border-t-2 md:border-l-0 md:pt-8 md:pr-8 md:pl-0">
              <span aria-hidden="true" className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-electric md:-top-[7px] md:left-0" />
              <h3 className="sub">{p.title}</h3><p className="mt-2 text-slate-700">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      ) : (
        <ol className="mt-14 lg:mt-20">
          {x.process.map((p, i) => (
            <li key={p.title} style={{ '--step': `${i * 18}%` }} className="lg:ml-(--step) lg:w-[46%]"><Reveal className="border-t-2 border-navy py-6"><h3 className="heading">{p.title}</h3><p className="mt-2 max-w-md text-slate-700">{p.text}</p></Reveal></li>
          ))}
        </ol>
      )}
    </div>
  )
}

export function Outputs({ d, x, tint }) {
  const list = d.products ?? x.outputs
  return (
    <div className="wrap">
      <div className="grid gap-10 rounded-panel p-7 md:p-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16" style={{ background: tint }}>
        <h2 id="outputs-title" className="heading">{x.outputsTitle ?? 'Products'}</h2>
        <ul className="divide-y divide-navy/15">
          {list.map((p) => <li key={p.name} className="py-5 first:pt-0 last:pb-0"><h3 className="sub">{p.name}</h3><p className="mt-1 text-slate-700">{p.text}</p></li>)}
        </ul>
      </div>
    </div>
  )
}

export function Uses({ b, d }) {
  return (
    <div className="wrap">
      <h2 id="uses-title" className="title max-w-3xl">When to call {b.name}</h2>
      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {d.useCases.map((u, i) => <Reveal key={u.title} delay={i * 0.07} className="border-t-2 border-navy pt-5"><h3 className="sub">{u.title}</h3><p className="mt-3 text-slate-700">{u.text}</p></Reveal>)}
      </div>
    </div>
  )
}

export function Industries({ d }) {
  return (
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
      <h2 id="industries-title" className="heading">Where it applies</h2>
      <ul className="border-t border-line">
        {d.applications.map((a) => (
          <li key={a.industry} className="group relative flex items-start justify-between gap-6 border-b border-line py-5">
            <div><h3 className="sub"><Link to={`/industries/#${a.industry}`} className="transition-colors after:absolute after:inset-0 group-hover:text-blue">{industryBySlug[a.industry].name}</Link></h3><p className="mt-1 text-slate-700">{a.text}</p></div>
            <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-electric transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Why({ b, d, x }) {
  const dark = x.why === 'dark'
  return (
    <div className="wrap">
      <h2 id="why-title" className="title max-w-3xl">Why choose {b.name}?</h2>
      <ul className={`mt-12 grid gap-10 ${dark ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:gap-x-20'}`}>
        {d.why.map((w, i) => <li key={w.title} className={dark ? 'border-t border-white/25 pt-6' : i === 0 ? 'md:row-span-2' : ''}><h3 className={dark || i ? 'sub' : 'heading'}>{w.title}</h3><p className={`mt-3 ${dark ? '' : i ? 'text-slate-700' : 'lead'}`}>{w.text}</p></li>)}
      </ul>
    </div>
  )
}
