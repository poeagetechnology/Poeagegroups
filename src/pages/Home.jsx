import { useCallback, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion'
import { group, registeredCompany } from '../config/site.js'
import { brands, brandBySlug } from '../data/brands.js'
import { industries } from '../data/industries.js'
import { groupFaqs, milestones } from '../data/company.js'
import { articles } from '../data/articles/index.js'
import { itemList } from '../lib/schema.js'
import { ArrowLink, Button, Faq } from '../components/ui.jsx'
import SceneSlot from '../components/SceneSlot.jsx'
import BrandPanels from '../components/BrandPanels.jsx'
import StickyStory from '../components/StickyStory.jsx'
import TestimonialSlider from '../components/TestimonialSlider.jsx'
import { Carousel, Magnetic } from '../components/interactions.jsx'
import { brandIcons } from '../components/brand-icons.js'
import { short } from '../lib/text.js'
import CorporateTimeline from '../components/CorporateTimeline.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import EnquirySection from '../components/EnquirySection.jsx'
import Poster from '../components/Poster.jsx'
import Reveal from '../components/Reveal.jsx'

export const handle = {
  seo: () => ({
    path: '/',
    title: 'Poeage Group | Eight Business Brands, Erode, India',
    description: 'Poeage Group is a multi-industry business group in Erode, Tamil Nadu, with eight brands in technology, construction, manpower, e-commerce, web, IT and more.',
    about: 'group',
    schema: [itemList('Poeage Group brands', brands)],
  }),
}

function Hero() {
  const [active, setActive] = useState('technology')
  const [picked, setPicked] = useState(false)
  const [live, setLive] = useState(false)
  const brand = brandBySlug[active]
  const select = useCallback((slug) => { setActive(slug); setPicked(true) }, [])
  return (
    <section aria-labelledby="hero-title" className="under-header relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(58%_62%_at_76%_42%,#dbeafe_0%,rgb(207_250_254/0.55)_45%,transparent_75%)]" />
      <div className="relative lg:min-h-[min(41rem,calc(100svh-13rem))]">
        <div className="wrap pointer-events-none relative z-10 pt-10 md:pt-16 lg:pt-[clamp(2.5rem,9vh,6rem)]">
          <div className="pointer-events-auto lg:max-w-[34rem]">
            <h1 id="hero-title" className="display">One Vision. <br />Eight Brands. <br /><span className="text-blue">Infinite Possibilities.</span></h1>
            <p className="lead mt-7 max-w-lg">{group.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Magnetic><Button to="/our-companies/" arrow>Explore Our Companies</Button></Magnetic>
              <Magnetic><Button to="/about-group/" variant="outline">Discover Poeage Group</Button></Magnetic>
            </div>
          </div>
        </div>
        <SceneSlot
          scene="ecosystem"
          fallbackPoster={picked && !live ? active : undefined}
          alt={picked && !live ? `${brand.name}: ${brand.model.toLowerCase()}` : 'Model of the Poeage Group ecosystem: eight brand objects arranged in a ring around the group’s emblem'}
          sizes="(min-width: 1024px) 62vw, 100vw"
          priority
          active={active}
          onSelect={select}
          onModeChange={setLive}
          className="mt-4 lg:absolute! lg:top-1/2 lg:right-[max(-4vw,calc(50vw-48rem))] lg:mt-0 lg:w-[min(62vw,64rem)] lg:-translate-y-[47%]"
        />
      </div>
      <div className="wrap relative z-10 pb-12">
        <div role="group" aria-label="Choose a brand to highlight" className="grid grid-cols-2 border-t border-slate-300 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map((b) => {
            const Icon = brandIcons[b.slug]
            return (
            <button
              key={b.slug}
              type="button"
              aria-pressed={active === b.slug}
              onClick={() => select(b.slug)}
              className={`relative min-h-14 px-2 py-3 text-left text-[0.95rem] leading-tight font-semibold transition-colors before:absolute before:inset-x-0 before:-top-px before:h-[3px] before:origin-left before:transition-transform before:duration-500 ${active === b.slug ? 'text-navy before:scale-x-100 before:bg-blue' : 'text-slate-600 before:scale-x-0 before:bg-blue hover:text-blue'}`}
            >
              <span className="flex items-center gap-2"><Icon aria-hidden="true" className="size-4 shrink-0 text-electric" />{short(b)}</span>
            </button>
            )
          })}
        </div>
        <div aria-live="polite" className="min-h-40 pt-4 md:min-h-24">
          <LazyMotion features={domAnimation}>
            <AnimatePresence mode="wait" initial={false}>
              <m.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="grid gap-x-10 gap-y-2 md:grid-cols-[auto_1fr_auto] md:items-baseline">
                <p><strong className="font-display text-xl tracking-tight text-navy">{brand.name}</strong><span className="block text-sm font-medium text-slate-600">{brand.category}</span></p>
                <p className="max-w-2xl text-slate-700">{brand.summary}</p>
                <ArrowLink to={brand.path}>Visit {brand.name}</ArrowLink>
              </m.div>
            </AnimatePresence>
          </LazyMotion>
        </div>
      </div>
    </section>
  )
}

export function Component() {
  return (
    <>
      <Hero />

      <section className="section border-t border-line bg-white" aria-labelledby="intro-title">
        <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
          <div>
            <h2 id="intro-title" className="heading">What is Poeage Group?</h2>
            <p className="lead mt-6">{group.description}</p>
            <p className="mt-5 max-w-2xl text-slate-700">Each brand has its own field and its own page. What they share is a founder, a home in Erode and the option of working on one customer’s problem together.</p>
            <ArrowLink to="/about-group/" className="mt-7">Read about the group</ArrowLink>
          </div>
          <dl className="self-start border-t border-line">
            {[['Based in', 'Erode, Tamil Nadu, India'], ['Founder', `${group.founder.prefix} ${group.founder.name}`], ['Brands', 'Eight, across eight fields of business'], ['Registered company', registeredCompany.legalName]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-4"><dt className="text-slate-600">{k}</dt><dd className="font-semibold text-navy">{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section overflow-x-clip" aria-labelledby="brands-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="brands-title" className="title max-w-2xl">Eight brands, one ecosystem</h2>
            <ArrowLink to="/our-companies/">Compare all eight</ArrowLink>
          </div>
          <BrandPanels />
        </div>
      </section>

      <StickyStory />

      <section className="section" aria-labelledby="industries-title">
        <div className="wrap">
          <Carousel label="Industries" header={<><h2 id="industries-title" className="heading">Industries we serve</h2><p className="lead mt-4 max-w-xl">Start from your industry and see which brands are relevant to it.</p></>}>
            {industries.map((i) => (
              <li key={i.slug} className="group relative flex min-h-72 flex-col rounded-card bg-white p-6 ring-1 ring-line transition-shadow duration-300 focus-within:ring-2 focus-within:ring-electric hover:shadow-raised">
                <h3 className="sub"><Link to={`/industries/#${i.slug}`} className="outline-none after:absolute after:inset-0">{i.name}</Link></h3>
                <p className="mt-3 text-slate-700">{i.summary}</p>
                <p className="mt-auto pt-6 text-sm font-medium text-slate-600">{i.brands.map((b) => short(brandBySlug[b])).join(', ')}</p>
                <span aria-hidden="true" className="mt-4 h-0.5 w-10 bg-electric transition-all duration-500 ease-out-soft group-hover:w-full" />
              </li>
            ))}
          </Carousel>
          <ArrowLink to="/industries/" className="mt-8">All industries in detail</ArrowLink>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="innovation-title">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="overflow-hidden rounded-panel bg-wash"><Poster id="innovation" alt="Rendered model of a delivery rover circling a processor while a drone scans from above" sizes="(min-width: 1024px) 620px, 90vw" /></Reveal>
          <div>
            <h2 id="innovation-title" className="heading">Innovation that has to earn its place</h2>
            <p className="lead mt-6">New technology is useful when it removes a difficulty for the person using it. That is the test applied to robotics, AI and the group’s own software.</p>
            <p className="mt-5 text-slate-700">Some of this work is available today and some is still research. The group says which is which, because a customer planning a factory line needs to know.</p>
            <ArrowLink to="/innovation/" className="mt-7">See what is being developed</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="founder-title">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="founder-title" className="heading">Founder and leadership</h2>
          <div>
            <p className="title font-display text-navy">{group.founder.prefix} {group.founder.name}</p>
            <p className="mt-3 font-medium text-slate-600">Founder, Poeage Group</p>
            <p className="lead mt-6 max-w-2xl">Mr. Gunasekaran founded Poeage in Erode, starting with web and application development, and has since extended the work into the eight brands that form the group.</p>
            <ArrowLink to="/leadership/" className="mt-7">More about leadership</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white" aria-labelledby="milestones-title">
        <div className="wrap">
          <h2 id="milestones-title" className="heading mb-14">Milestones so far</h2>
          <CorporateTimeline items={milestones} />
        </div>
      </section>

      <TestimonialSlider />

      <section className="section" aria-labelledby="insights-title">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 id="insights-title" className="heading">Insights</h2>
            <ArrowLink to="/insights/">All articles</ArrowLink>
          </div>
          <div className="grid gap-10 md:grid-cols-3 md:gap-8">{articles.slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        </div>
      </section>

      <section className="section border-t border-line bg-white" aria-labelledby="faq-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="faq-title" className="heading">Questions about Poeage Group</h2>
          <Faq items={groupFaqs} />
        </div>
      </section>

      <EnquirySection title="Tell us what you are working on">
        <p>Describe the task or problem in your own words. If you are not sure which brand fits, leave that to us.</p>
      </EnquirySection>
    </>
  )
}
