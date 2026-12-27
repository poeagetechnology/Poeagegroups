import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { group } from '../config/site.js'
import { localBusiness } from '../lib/schema.js'
import { track } from '../lib/analytics.js'
import { ArrowLink, Button, Email, PageHeader, Phone } from '../components/ui.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'

const crumbs = [{ name: 'Contact', path: '/contact/' }]
export const handle = {
  seo: () => ({
    path: '/contact/', breadcrumbs: crumbs, pageType: 'ContactPage', about: 'group',
    title: 'Contact Poeage Group | Office in Erode, Tamil Nadu',
    description: 'Call, email or send an enquiry to Poeage Group. Main office at 36A, Main Road, Kavandhapadi, Erode 638455, with a corporate e-office in Guindy, Chennai.',
    schema: [localBusiness()],
  }),
}

export function Component() {
  const [map, setMap] = useState(false)
  const { erode, chennai } = group.offices
  return (
    <>
      <PageHeader crumbs={crumbs} title="Contact Poeage Group"><p>Say what your message is about and the form will ask only what is needed. If you already know the brand, choose it and the message will be marked for that team.</p></PageHeader>
      <section id="enquiry" className="wrap grid gap-12 pb-24 lg:grid-cols-[1.4fr_1fr] lg:gap-20" aria-label="Enquiry form and contact details">
        <EnquiryForm choose />
        <address className="space-y-9 not-italic">
          <div><h2 className="sub">Call or write</h2><p className="mt-3 text-lg leading-9"><Phone place="contact" /><br /><Email place="contact" /></p></div>
          <div><h2 className="sub">{erode.kind}: Erode</h2><p className="mt-3">{erode.street}<br />{erode.locality}, {erode.region} {erode.postalCode}</p><p className="mt-3 text-slate-700">{erode.note}</p><p className="mt-3"><a href={erode.mapUrl} className="link" rel="noopener" onClick={() => track('contact_click', { method: 'directions', place: 'contact' })}>Get directions</a></p></div>
          <div><h2 className="sub">{chennai.kind}: {chennai.label}</h2><p className="mt-3 text-slate-700">{chennai.note}</p></div>
        </address>
      </section>
      <section className="border-t border-line bg-white" aria-labelledby="map-title">
        <div className="wrap py-16">
          <h2 id="map-title" className="heading">Find the Erode office</h2>
          <div className="mt-8 flex h-105 items-center justify-center overflow-hidden rounded-2xl bg-slate-200/70">
            {map ? <iframe title="Map showing the Poeage Group office in Kavandhapadi, Erode" src={`https://www.google.com/maps?q=${encodeURIComponent(erode.mapQuery)}&output=embed`} className="size-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : (
              <div className="max-w-md p-6 text-center"><MapPin aria-hidden="true" className="mx-auto size-9 text-blue" /><p className="mt-4">{erode.mapQuery}</p><Button type="button" onClick={() => setMap(true)} className="mt-6">Load map</Button><p className="mt-3 text-sm text-slate-600">The map comes from Google and may set cookies.</p></div>
            )}
          </div>
          <ArrowLink to="/about-group/" className="mt-8">Where the group works in Tamil Nadu</ArrowLink>
        </div>
      </section>
    </>
  )
}
