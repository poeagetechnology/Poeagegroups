import { Link } from 'react-router'
import { group, registeredCompany } from '../config/site.js'
import { ArrowLink, PageHeader } from '../components/ui.jsx'
import EnquirySection from '../components/EnquirySection.jsx'

const crumbs = [{ name: 'Leadership', path: '/leadership/' }]
export const handle = {
  seo: () => ({
    path: '/leadership/', breadcrumbs: crumbs, pageType: 'ProfilePage', mainEntity: 'founder',
    title: 'Gowrishankar Gunasekaran, Founder | Poeage Group',
    description: 'Mr. Gowrishankar Gunasekaran is the founder of Poeage Group in Erode, Tamil Nadu. Read about his role and the ideas that guide the group’s eight brands.',
  }),
}

const principles = [
  { title: 'Purpose before technology', text: 'A system should remove a real difficulty for the person who uses it. Until it does, the work is unfinished.' },
  { title: 'Own products teach responsibility', text: 'Building its own products makes the group answerable for what happens after launch: support, updates and the case nobody planned for.' },
  { title: 'Serious work outside the big cities', text: 'Capable engineering can be done from Erode. That gives local industry a partner close by and gives young people a reason to build careers here.' },
]

export function Component() {
  const { prefix, name } = group.founder
  return (
    <>
      <PageHeader crumbs={crumbs} title={`${prefix} ${name}`}>
        <p><strong className="text-navy">Founder, Poeage Group.</strong> He is also Founder and Managing Director of <Link to="/companies/technology/" className="link">{registeredCompany.legalName}</Link>.</p>
      </PageHeader>
      <section className="section bg-white" aria-labelledby="role-title">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <h2 id="role-title" className="heading">From one team to eight brands</h2>
          <div className="space-y-5 text-slate-700">
            <p className="lead text-navy">Mr. Gunasekaran founded Poeage in Erode in 2023 with web and application development as its first line of work.</p>
            <p>AI development followed in 2024 and software products in 2025. Robotics and automation are now the main direction on the technology side, while the group’s other brands cover construction, workforce, commerce, IT and marketing.</p>
            <p>As founder he sets the direction of the group. In Poeage Technology he also oversees product development and stays involved with customers whose projects cross several fields.</p>
            <ArrowLink to="/about-group/">The group’s story and structure</ArrowLink>
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="principles-title">
        <div className="wrap">
          <h2 id="principles-title" className="heading">Ideas that guide the work</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">{principles.map((p) => <div key={p.title} className="border-t-2 border-navy pt-5"><h3 className="sub">{p.title}</h3><p className="mt-3 text-slate-700">{p.text}</p></div>)}</div>
        </div>
      </section>
      <div className="border-t border-line bg-white"><EnquirySection title="Partnerships and media" type="partnership"><p>For partnership proposals or media questions, write a short note here and mark it for the founder’s office.</p></EnquirySection></div>
    </>
  )
}
