import { useParams } from 'react-router'
import { jobs } from '../data/company.js'
import { jobNode } from '../lib/schema.js'
import { PageHeader, formatDate } from '../components/ui.jsx'
import RichText from '../components/RichText.jsx'
import EnquirySection from '../components/EnquirySection.jsx'

const find = (slug) => jobs.find((j) => j.slug === slug)
const crumbsFor = (j) => [{ name: 'Careers', path: '/careers/' }, { name: j.title, path: `/careers/${j.slug}/` }]

export function loader({ params }) {
  if (!find(params.slug)) throw new Response('Not found', { status: 404 })
  return null
}

export const handle = {
  seo: ({ params }) => {
    const j = find(params.slug)
    if (!j) return { path: '/404/', title: 'Page not found | Poeage Group', description: 'This page does not exist.', noindex: true }
    return { path: `/careers/${j.slug}/`, title: `${j.title}, ${j.location} | Poeage Group`, description: j.summary, breadcrumbs: crumbsFor(j), schema: [jobNode(j)] }
  },
}

export { default as ErrorBoundary } from '../components/RouteError.jsx'

export function Component() {
  const j = find(useParams().slug)
  return (
    <>
      <PageHeader crumbs={crumbsFor(j)} title={j.title}><p>{j.summary}</p><p className="text-base">{j.location}. Apply by {formatDate(j.validThrough)}.</p></PageHeader>
      <div className="bg-white py-16"><div className="wrap"><div className="max-w-3xl"><RichText blocks={j.blocks} /></div></div></div>
      <EnquirySection title="Apply for this role" type="career" brand={j.brand} messageLabel="Why this role?" hint="Include a link to your CV."><p>Tell us briefly about relevant work you have done.</p></EnquirySection>
    </>
  )
}
