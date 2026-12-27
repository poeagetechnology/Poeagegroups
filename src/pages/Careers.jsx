import { Link } from 'react-router'
import { jobs } from '../data/company.js'
import { brands } from '../data/brands.js'
import { Email, PageHeader } from '../components/ui.jsx'
import EnquirySection from '../components/EnquirySection.jsx'

const crumbs = [{ name: 'Careers', path: '/careers/' }]
export const handle = {
  seo: () => ({
    path: '/careers/', breadcrumbs: crumbs,
    title: 'Careers at Poeage Group | Work in Erode, Tamil Nadu',
    description: 'Current vacancies at Poeage Group and how to introduce yourself when no role is listed. Poeage never asks applicants for payment.',
  }),
}

export function Component() {
  return (
    <>
      <PageHeader crumbs={crumbs} title="Careers at Poeage Group"><p>The group’s work ranges from robot cells to building sites. If you do careful work in one of our fields, we would like to hear from you.</p></PageHeader>
      <section className="section bg-white" aria-labelledby="open-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="open-title" className="heading">Open positions</h2>
          {jobs.length ? (
            <ul className="border-t border-line">{jobs.map((j) => <li key={j.slug} className="border-b border-line py-5"><h3 className="sub"><Link to={`/careers/${j.slug}/`} className="link">{j.title}</Link></h3><p className="mt-1 text-slate-700">{j.location}</p></li>)}</ul>
          ) : (
            <div><p className="lead text-navy">No vacancies are listed at the moment.</p><p className="mt-4 text-slate-700">Every confirmed role is published on this page. You can also introduce yourself below, and we will get in touch if something suitable opens.</p></div>
          )}
        </div>
      </section>
      <section className="section" aria-labelledby="fields-title">
        <div className="wrap">
          <h2 id="fields-title" className="heading">Fields we work in</h2>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">{brands.map((b) => <li key={b.slug} className="border-t border-line py-4"><Link to={b.path} className="link">{b.name}</Link><span className="block text-slate-700">{b.category}</span></li>)}</ul>
          <div className="mt-14 rounded-2xl bg-amber-50 p-7 ring-1 ring-amber-200"><h2 className="sub">Protect yourself from job fraud</h2><p className="mt-2 max-w-3xl text-slate-800">Poeage Group does not charge applicants for interviews, training, equipment or offer letters. If someone asks you for money in our name, do not pay. Write to <Email place="careers" />.</p></div>
        </div>
      </section>
      <div className="border-t border-line bg-white"><EnquirySection title="Introduce yourself" type="career"><p>Tell us what you do well, what you have worked on and where you are based.</p></EnquirySection></div>
    </>
  )
}
