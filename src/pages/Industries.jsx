import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { industries } from '../data/industries.js'
import { brandBySlug } from '../data/brands.js'
import { brandDetails } from '../data/brand-details.js'
import { articleBySlug, articlePath } from '../data/articles/index.js'
import { useActiveStep } from '../hooks/useActiveStep.js'
import { serviceId } from '../lib/text.js'
import { brandIcons } from '../components/brand-icons.js'
import { PageHeader } from '../components/ui.jsx'
import SceneSlot from '../components/SceneSlot.jsx'
import EnquirySection from '../components/EnquirySection.jsx'

const crumbs = [{ name: 'Industries', path: '/industries/' }]
export const handle = {
  seo: () => ({
    path: '/industries/', breadcrumbs: crumbs,
    title: 'Industries Served by Poeage Group in Tamil Nadu',
    description: 'How Poeage Group works with manufacturing, textiles, construction, healthcare, retail, education, logistics and professional services in Tamil Nadu.',
  }),
}

// Services worth opening first for each industry. Names must match brand-details.js.
const services = {
  manufacturing: ['Industrial automation', 'Robotics', 'Commercial construction'],
  textiles: ['Staffing', 'Industrial automation'],
  construction: ['Residential construction', 'Commercial construction', 'Construction management'],
  healthcare: ['Healthcare software', 'Infrastructure support'],
  retail: ['Online marketplace', 'Commercial construction'],
  education: ['E-learning technology', 'Building development'],
  logistics: ['Industrial automation', 'Robotics'],
  'professional-services': ['Customer management', 'Business analytics'],
  'human-resources': ['Recruitment', 'Staffing'],
  'digital-business': ['Software development', 'SaaS products'],
}
const find = (name) => {
  for (const [slug, d] of Object.entries(brandDetails)) if (d.services.some((s) => s.name === name)) return { name, to: `${brandBySlug[slug].path}#${serviceId(name)}` }
}

export function Component() {
  const [ref, active] = useActiveStep('[data-step]', '-35% 0px -60% 0px')
  return (
    <>
      <PageHeader crumbs={crumbs} title="Industries we serve"
        aside={<SceneSlot scene="industry" alt="Model of an industrial district with a factory, hospital, shop, warehouse and delivery truck" sizes="(min-width: 1024px) 600px, 92vw" priority />}>
        <p>Most problems belong to an industry before they belong to a technology. Find yours below to see where the group can help and which brand to contact.</p>
      </PageHeader>
      <div className="border-t border-line bg-white">
        <div className="wrap grid gap-6 py-14 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20 lg:py-20">
          <nav aria-label="Industries" className="no-print lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 lg:block">
              {industries.map((i, n) => <li key={i.slug}><a href={`#${i.slug}`} aria-current={n === active ? 'true' : undefined} className="flex min-h-11 items-center font-medium text-slate-600 transition-all duration-300 hover:text-blue lg:border-l-2 lg:border-line lg:pl-4 lg:aria-[current=true]:border-electric lg:aria-[current=true]:pl-6 lg:aria-[current=true]:font-bold lg:aria-[current=true]:text-navy">{i.name}</a></li>)}
            </ul>
          </nav>
          <div ref={ref}>
            {industries.map((i) => (
              <section key={i.slug} id={i.slug} data-step aria-labelledby={`${i.slug}-t`} className="border-b border-line py-14 first:pt-2 last:border-0 lg:py-20">
                <h2 id={`${i.slug}-t`} className="title">{i.name}</h2>
                <p className="lead mt-5 max-w-3xl">{i.text}</p>
                <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                  {i.brands.map((s) => {
                    const Icon = brandIcons[s]
                    const text = i.uses?.[s] ?? brandDetails[s].applications.find((a) => a.industry === i.slug)?.text ?? brandBySlug[s].summary
                    return (
                      <li key={s} className="group relative rounded-card p-6 transition-shadow sm:last:odd:col-span-2 duration-300 focus-within:ring-2 focus-within:ring-electric hover:shadow-raised" style={{ background: `color-mix(in srgb, ${brandBySlug[s].accent} 9%, #fff)` }}>
                        <div className="flex items-center justify-between"><Icon aria-hidden="true" className="size-6 text-navy" /><ArrowUpRight aria-hidden="true" className="size-5 text-navy opacity-40 transition group-hover:opacity-100" /></div>
                        <h3 className="sub mt-4"><Link to={brandBySlug[s].path} className="outline-none after:absolute after:inset-0">{brandBySlug[s].name}</Link></h3>
                        <p className="mt-1.5 text-slate-700">{text}</p>
                      </li>
                    )
                  })}
                </ul>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div><h3 className="font-sans font-semibold">Useful services</h3><ul className="mt-2 space-y-1">{services[i.slug].map(find).map((s) => <li key={s.name}><Link to={s.to} className="link">{s.name}</Link></li>)}</ul></div>
                  {i.articles && <div><h3 className="font-sans font-semibold">Worth reading</h3><ul className="mt-2 space-y-1">{i.articles.map((s) => <li key={s}><Link to={articlePath(articleBySlug[s])} className="link">{articleBySlug[s].title}</Link></li>)}</ul></div>}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
      <EnquirySection title="Your industry is not listed?"><p>The list shows where the brands fit most naturally. If your work is different, describe it and we will tell you honestly whether we can help.</p></EnquirySection>
    </>
  )
}
