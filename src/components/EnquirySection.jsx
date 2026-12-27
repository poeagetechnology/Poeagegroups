import EnquiryForm from './EnquiryForm.jsx'
import { Email, Phone } from './ui.jsx'

export default function EnquirySection({ title, children, ...form }) {
  return (
    <section id="enquiry" className="section" aria-labelledby="enquiry-title">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h2 id="enquiry-title" className="heading">{title}</h2>
          <div className="lead mt-5 max-w-md">{children}</div>
          <p className="mt-8 leading-8"><Phone place="enquiry" /><br /><Email place="enquiry" /></p>
        </div>
        <EnquiryForm {...form} />
      </div>
    </section>
  )
}
