import { Link } from 'react-router'
import { group, registeredCompany } from '../config/site.js'
import { brands } from '../data/brands.js'
import { brandDetails } from '../data/brand-details.js'
import { industries } from '../data/industries.js'
import { groupFaqs, markets, milestones } from '../data/company.js'
import { mission, philosophy, values, vision } from '../data/about.js'
import { ArrowLink, Faq, PageHeader } from '../components/ui.jsx'
import { Counter, Tabs } from '../components/interactions.jsx'
import InteractiveNetwork from '../components/InteractiveNetwork.jsx'
import InteractiveTimeline from '../components/InteractiveTimeline.jsx'
import SceneSlot from '../components/SceneSlot.jsx'

const crumbs = [{ name: 'About Group', path: '/about-group/' }]
export const handle = {
  seo: () => ({
    path: '/about-group/', breadcrumbs: crumbs, pageType: 'AboutPage', mainEntity: 'group',
    title: 'About Poeage Group | Multi-Industry Business Group',
    description: 'Who Poeage Group is, how its eight brands are organised, where it works in Tamil Nadu and how it has grown since 2023. Facts about the group in one place.',
  }),
}

// Counted from the content of this website, so the figures are always true.
const facts = [
  [brands.length, 'brands, each with its own field'],
  [brands.reduce((n, b) => n + brandDetails[b.slug].services.length, 0), 'services described on this website'],
  [industries.length, 'industries the brands address'],
]

export function Component() {
  const { erode, chennai } = group.offices
  return (
    <>
      <PageHeader crumbs={crumbs} title="A business group that began with software and kept going"
        aside={<SceneSlot scene="globe" alt="Dotted globe turned towards India, with markers at Erode and Chennai" sizes="(min-width: 1024px) 600px, 92vw" priority />}>
        <p>{group.description}</p>
      </PageHeader>

      <section className="border-y border-line bg-white" aria-label="The group in figures">
        <dl className="wrap grid divide-line max-sm:divide-y sm:grid-cols-3 sm:divide-x">
          {facts.map(([n, label]) => <div key={label} className="flex flex-col-reverse justify-end py-8 sm:px-8 sm:first:pl-0"><dt className="mt-1 text-slate-700">{label}</dt><dd className="font-display text-6xl font-bold tracking-tight text-navy tabular-nums"><Counter value={n} /></dd></div>)}
        </dl>
      </section>

      <section className="on-dark section bg-abyss text-slate-300" aria-labelledby="vision-title">
        <div className="wrap">
          <h2 id="vision-title" className="text-lg font-semibold text-cyan!">Our vision</h2>
          <p className="title mt-4 max-w-5xl font-display text-balance text-white">{vision}</p>
          <div className="mt-16 grid gap-8 border-t border-white/20 pt-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><h2 className="heading">Our mission</h2><p className="max-w-2xl text-xl leading-relaxed text-slate-200">{mission}</p></div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="values-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="values-title" className="title lg:sticky lg:top-32 lg:self-start">What we hold to</h2>
          <ul className="border-t border-line">{values.map((v) => <li key={v.title} className="border-b border-line py-7"><h3 className="heading">{v.title}</h3><p className="mt-2 max-w-xl text-slate-700">{v.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="section bg-wash" aria-labelledby="philosophy-title">
        <div className="wrap">
          <h2 id="philosophy-title" className="title mb-10 max-w-3xl">Three ideas behind the group</h2>
          <Tabs label="Business philosophy" items={philosophy.map((p) => ({ label: p.title, content: <><h3 className="sr-only">{p.title}</h3><p className="max-w-3xl font-display text-[clamp(1.4rem,2.6vw,2.1rem)] leading-snug font-semibold tracking-tight text-navy">{p.text}</p></> }))} />
        </div>
      </section>

      <section className="section" aria-labelledby="timeline-title">
        <div className="wrap"><h2 id="timeline-title" className="title mb-10">How did Poeage grow?</h2><InteractiveTimeline items={milestones} /></div>
      </section>

      <section className="section bg-white" aria-labelledby="organised-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="organised-title" className="heading">How is the group organised?</h2>
          <div className="space-y-5 text-slate-700">
            <p className="lead text-navy">Poeage Group is organised as eight brands, each responsible for one field of business.</p>
            <p>A brand is the name a customer deals with. It is not automatically a separate company. Poeage Technology is operated by {registeredCompany.legalName}, which is registered in India. The other names on this website are presented as brands of the group.</p>
            <p>The arrangement exists for a practical reason. Someone opening a small factory needs a building, people, machines, software, a website and customers. Those usually come from six suppliers who have never met. Here they can be part of one conversation, or bought one at a time.</p>
            <ArrowLink to="/our-companies/">Compare the eight brands</ArrowLink>
          </div>
        </div>
      </section>

      <section className="on-dark section bg-navy text-slate-300" aria-labelledby="eco-title">
        <div className="wrap"><h2 id="eco-title" className="title mb-12 max-w-3xl">The ecosystem</h2><InteractiveNetwork /></div>
      </section>

      <section className="section" aria-labelledby="founder-title">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="founder-title" className="heading">Founder and leadership</h2>
          <div>
            <p className="title font-display text-navy">{group.founder.prefix} {group.founder.name}</p>
            <p className="mt-3 font-medium text-slate-600">Founder, Poeage Group</p>
            <p className="lead mt-6 max-w-2xl">He started Poeage in Erode in 2023 and sets the direction of the group. He is also Founder and Managing Director of <Link to="/companies/technology/" className="link">{registeredCompany.legalName}</Link>.</p>
            <ArrowLink to="/leadership/" className="mt-7">Read the founder’s profile</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-white" aria-labelledby="where-title">
        <div className="wrap">
          <h2 id="where-title" className="title max-w-3xl">Where the group works</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-[1.6fr_1fr]">
            <div className="on-dark rounded-panel bg-blue p-8 text-blue-50 md:p-10"><h3 className="heading">{erode.label}</h3><p className="mt-1 font-semibold text-white">{erode.kind}</p><p className="mt-5 max-w-md">{erode.street}, {erode.locality}, {erode.region} {erode.postalCode}. {erode.note}</p></div>
            <div className="rounded-panel bg-wash p-8 md:p-10"><h3 className="sub">{chennai.label}</h3><p className="mt-1 font-semibold text-slate-700">{chennai.kind}</p><p className="mt-5 text-slate-700">{chennai.note}</p></div>
          </div>
          <h3 className="heading mt-20">Serving Tamil Nadu from Erode</h3>
          <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {markets.map((x) => <div key={x.city}><dt className="sub font-display text-navy">{x.city}</dt><dd className="mt-2 text-slate-700">{x.text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section border-t border-line" aria-labelledby="faq-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20"><h2 id="faq-title" className="heading">Facts people ask for</h2><Faq items={groupFaqs} /></div>
      </section>
    </>
  )
}
