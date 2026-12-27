import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Poster from './Poster.jsx'

export default function Company3DCard({ brand, heading: H = 'h3', note }) {
  return (
    <article className="group relative flex h-full items-stretch overflow-hidden sm:flex-col rounded-2xl bg-white ring-1 ring-line transition-shadow duration-300 focus-within:ring-2 focus-within:ring-blue hover:shadow-[0_18px_40px_-18px_rgb(11_18_32/0.28)]">
      <div className="flex w-[38%] shrink-0 items-center overflow-hidden sm:block sm:w-full" style={{ background: `color-mix(in srgb, ${brand.accent} 10%, #f8fafc)` }}>
        <Poster id={brand.slug} sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 38vw" className="transition-transform duration-700 ease-out-soft group-hover:scale-105" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <H className="sub">
          <Link to={brand.path} className="outline-none after:absolute after:inset-0">{brand.name}</Link>
        </H>
        <p className="mt-1 text-sm font-medium text-slate-600">{brand.category}</p>
        <p className="mt-2 flex-1 text-[0.95rem] sm:mt-3 sm:text-[0.975rem] leading-relaxed text-slate-700">{note ?? brand.summary}</p>
        <ArrowRight aria-hidden="true" className="mt-5 hidden size-5 text-blue sm:block transition-transform duration-300 group-hover:translate-x-1.5" />
      </div>
    </article>
  )
}
