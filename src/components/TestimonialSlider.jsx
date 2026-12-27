import { brandBySlug } from '../data/brands.js'
import { testimonials } from '../data/testimonials.js'
import { Carousel } from './interactions.jsx'

export default function TestimonialSlider() {
  const approved = testimonials.filter((t) => t.permission)
  if (!approved.length) return null
  return (
    <section className="section bg-wash" aria-labelledby="quotes-title">
      <div className="wrap">
        <Carousel label="Customer quotes" itemWidth="min(34rem, 88vw)" header={<h2 id="quotes-title" className="heading">What customers say</h2>}>
          {approved.map((t) => (
            <li key={t.quote} className="rounded-card bg-white p-8 ring-1 ring-line">
              <blockquote className="text-xl leading-relaxed text-navy"><p>{t.quote}</p></blockquote>
              <p className="mt-6 font-semibold text-navy">{t.name}</p>
              <p className="text-slate-600">{t.role}, {t.company}. Customer of {brandBySlug[t.brand].name}.</p>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  )
}
