import { useState } from 'react'
import { Link } from 'react-router'
import { registeredCompany } from '../config/site.js'
import { brands } from '../data/brands.js'
import { brandDetails } from '../data/brand-details.js'
import { itemList } from '../lib/schema.js'
import { PageHeader } from '../components/ui.jsx'
import Company3DCard from '../components/Company3DCard.jsx'
import { Tilt } from '../components/interactions.jsx'
import InteractiveNetwork from '../components/InteractiveNetwork.jsx'
import EnquirySection from '../components/EnquirySection.jsx'

const crumbs = [{ name: 'Our companies', path: '/our-companies/' }]
export const handle = {
  seo: () => ({
    path: '/our-companies/', breadcrumbs: crumbs, pageType: 'CollectionPage', about: 'group',
    title: 'Poeage Group Companies: Compare All Eight Brands',
    description: 'The eight Poeage Group companies and brands side by side: Technology, Builders, Nexus, Hub, Web Services, IT Solutions, Digital Marketing and CRM.',
    schema: [itemList('Poeage Group companies and brands', brands)],
  }),
}

// Plain-language starting points for people who do not know the brand names.
const needs = [
  ['Build or extend', ['builders']],
  ['Hire people', ['nexus']],
  ['Automate work', ['technology', 'it-solutions']],
  ['Get a website', ['web-services', 'hub']],
  ['Sell online', ['hub', 'web-services', 'digital-marketing']],
  ['Find customers', ['digital-marketing', 'crm', 'web-services']],
  ['Fix IT problems', ['it-solutions', 'technology']],
]

export function Component() {
  const [need, setNeed] = useState(null)
  const shown = need === null ? brands : brands.filter((b) => needs[need][1].includes(b.slug))
  const chip = (on) => `min-h-11 rounded-full px-5 font-medium transition-colors ${on ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-line hover:ring-navy'}`
  return (
    <>
      <PageHeader crumbs={crumbs} title="Our companies and brands">
        <p>Poeage Group works through eight brands, each with one field of business. Use this page to find the right one, or to see how they fit together.</p>
      </PageHeader>
      <section className="wrap pb-20 md:pb-28" aria-label="Brand directory">
        <div role="group" aria-label="What do you need to do?" className="mb-10 flex flex-wrap gap-2">
          <button type="button" aria-pressed={need === null} onClick={() => setNeed(null)} className={chip(need === null)}>All eight</button>
          {needs.map(([label], i) => <button key={label} type="button" aria-pressed={need === i} onClick={() => setNeed(i)} className={chip(need === i)}>{label}</button>)}
        </div>
        <p role="status" className="sr-only">{shown.length} {shown.length === 1 ? 'brand' : 'brands'} shown</p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{shown.map((b) => <li key={b.slug} className="drop"><Tilt><Company3DCard brand={b} heading="h2" /></Tilt></li>)}</ul>
      </section>
      <section className="on-dark section bg-navy text-slate-300" aria-labelledby="network-title">
        <div className="wrap">
          <h2 id="network-title" className="title mb-12 max-w-3xl">How the brands support each other</h2>
          <InteractiveNetwork />
        </div>
      </section>
      <section className="section bg-white" aria-labelledby="table-title">
        <div className="wrap">
          <h2 id="table-title" className="heading">Which brand does what?</h2>
          <div className="mt-10 overflow-x-auto" role="region" aria-label="Business areas by brand" tabIndex={0}>
            <table className="w-full min-w-[46rem] border-collapse text-left">
              <thead><tr>{['Brand', 'Field', 'Business areas'].map((h) => <th key={h} scope="col" className="border-b-2 border-navy py-3 pr-6 text-navy">{h}</th>)}</tr></thead>
              <tbody>
                {brands.map((b) => (
                  <tr key={b.slug} className="align-top">
                    <th scope="row" className="border-b border-line py-4 pr-6 font-semibold whitespace-nowrap"><Link to={b.path} className="link">{b.name}</Link></th>
                    <td className="border-b border-line py-4 pr-6 text-slate-700">{b.category}</td>
                    <td className="border-b border-line py-4 text-slate-700">{brandDetails[b.slug].services.map((s) => s.name).join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 max-w-3xl text-slate-700">These are business brands and not eight separately incorporated companies. Poeage Technology is operated by {registeredCompany.legalName}, a company registered in India.</p>
        </div>
      </section>
      <EnquirySection title="Not sure which brand to choose?"><p>Tell us the problem. The enquiry will be passed to the brand that fits.</p></EnquirySection>
    </>
  )
}
