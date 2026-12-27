import { Link } from 'react-router'
import { innovationAreas, stages } from '../data/innovation.js'
import { brandBySlug } from '../data/brands.js'
import { ArrowLink, Breadcrumbs, Button } from '../components/ui.jsx'
import { ExpandableCard } from '../components/interactions.jsx'
import SceneSlot from '../components/SceneSlot.jsx'
import EnquirySection from '../components/EnquirySection.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import { articleBySlug } from '../data/articles/index.js'

const crumbs = [{ name: 'Innovation', path: '/innovation/' }]
export const handle = {
  seo: () => ({
    path: '/innovation/', breadcrumbs: crumbs, image: 'innovation', imageAlt: 'A processor, a rover and a drone', dark: true,
    title: 'Innovation at Poeage Group: Robotics, AI, Products',
    description: 'What Poeage Group is developing in robotics, artificial intelligence, business software and commerce, and what stage each area of work has reached.',
  }),
}

const tests = [
  { title: 'Does a real user have the problem?', text: 'Someone has to be able to describe the difficulty, how often it happens and what it costs. An idea that begins with a technology usually fails here.' },
  { title: 'Can the result be measured?', text: 'For a robot, that means a task that repeats. For an AI model, it means a decision that can be checked against known answers.' },
  { title: 'Who supports it after launch?', text: 'A product nobody maintains is a burden to its users. Support is planned before development starts, or the idea waits.' },
]

export function Component() {
  return (
    <>
      <section className="on-dark under-header relative overflow-hidden bg-abyss text-slate-300" aria-labelledby="page-title">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(50%_60%_at_72%_55%,rgb(37_99_235/0.4),transparent)]" />
        <div className="wrap relative pt-6"><Breadcrumbs items={crumbs} dark /></div>
        <div className="wrap relative grid items-center gap-6 pt-10 pb-16 lg:grid-cols-[1fr_1.25fr]">
          <div>
            <h1 id="page-title" className="title">What we are developing, and how far along it is</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed">Innovation at Poeage Group centres on robotics, artificial intelligence and the group’s own software. Each area below carries its current stage, so you can plan around what exists today.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button to="#areas" variant="light">See the areas of work</Button><Button to="#enquiry" variant="ghost">Bring us a problem</Button></div>
          </div>
          <SceneSlot scene="innovation" alt="Rendered model of a delivery rover circling a processor while a drone scans from above" sizes="(min-width: 1024px) 720px, 92vw" priority />
        </div>
      </section>

      <section id="areas" className="section bg-white" aria-labelledby="areas-title">
        <div className="wrap">
          <h2 id="areas-title" className="title">Areas of work</h2>
          <ul className="mt-12 border-t border-line">
            {innovationAreas.map((a) => (
              <li key={a.id} id={a.id} className="grid scroll-mt-10 gap-x-12 gap-y-5 border-b border-line py-9 lg:grid-cols-[1.6fr_1fr]">
                <div>
                  <h3 className="heading">{a.title}</h3>
                  <p className="mt-3 max-w-xl text-slate-700">{a.text}</p>
                  <p className="mt-4"><Link to={brandBySlug[a.brand].path} className="link">{brandBySlug[a.brand].name}</Link></p>
                </div>
                <div className="self-center">
                  <p className="font-display text-xl font-bold text-blue"><span className="sr-only">Stage: </span>{a.stage}</p>
                  <div aria-hidden="true" className="mt-3 grid grid-cols-4 gap-1.5">
                    {stages.map((s, i) => <span key={s} className={`border-t-4 pt-2 text-sm ${i < a.level ? 'border-electric' : 'border-line'} ${i === a.level - 1 ? 'font-semibold text-navy' : 'text-slate-500'}`}>{s}</span>)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="test-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 id="test-title" className="title">How does an idea get chosen?</h2>
            <p className="lead mt-6">An idea goes ahead when a real user has the problem, the result can be measured and someone will support it after launch. Many ideas stop there, and that is a good outcome too.</p>
          </div>
          <div className="space-y-4">{tests.map((t, i) => <ExpandableCard key={t.title} title={t.title} open={i === 0}><p>{t.text}</p></ExpandableCard>)}</div>
        </div>
      </section>

      <section className="section border-t border-line bg-white" aria-labelledby="read-title">
        <div className="wrap">
          <h2 id="read-title" className="heading mb-10">Before you automate</h2>
          <ArticleCard article={articleBySlug['is-your-process-ready-for-robotics']} wide />
          <ArrowLink to="/insights/" className="mt-10">All insights</ArrowLink>
        </div>
      </section>
      <div className="border-t border-line bg-wash"><EnquirySection title="Have a problem worth solving?" type="service" brand="technology"><p>Describe the task, how often it happens and what it costs you today.</p></EnquirySection></div>
    </>
  )
}
