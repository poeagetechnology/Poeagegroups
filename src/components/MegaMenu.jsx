import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { brands, brandBySlug } from '../data/brands.js'
import { innovationAreas } from '../data/innovation.js'
import { brandIcons } from './brand-icons.js'
import { ArrowLink } from './ui.jsx'
import Poster from './Poster.jsx'

export default function MegaMenu({ id, open }) {
  return (
    <div id={id} hidden={!open} className="drop absolute inset-x-0 top-full border-b border-line bg-white text-ink shadow-overlay">
      <div className="wrap grid gap-10 py-8 lg:grid-cols-[1fr_17rem]">
        <div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
            {brands.map((b) => {
              const Icon = brandIcons[b.slug]
              return (
                <li key={b.slug}>
                  <Link to={b.path} className="group flex items-center gap-4 rounded-card p-2.5 transition-colors hover:bg-wash">
                    <span className="w-28 shrink-0 overflow-hidden rounded-control" style={{ background: `color-mix(in srgb, ${b.accent} 13%, #f8fafc)` }}><Poster id={b.slug} sizes="112px" className="transition-transform duration-500 ease-out-soft group-hover:scale-110" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2 font-display font-bold text-navy"><Icon aria-hidden="true" className="size-4 shrink-0 text-electric" />{b.name}</span>
                      <span className="block text-sm font-medium text-slate-600">{b.category}</span>
                      <span className="mt-0.5 block text-sm text-slate-600">{b.summary}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="size-4 shrink-0 -translate-x-2 text-electric opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
                  </Link>
                </li>
              )
            })}
          </ul>
          <ArrowLink to="/our-companies/" className="mt-5 ml-2.5">Compare all eight brands</ArrowLink>
        </div>
        <div className="on-dark flex flex-col rounded-panel bg-abyss p-6 text-slate-300">
          <p className="font-display text-lg font-bold text-white">In development and in use</p>
          <ul className="mt-4 flex-1 divide-y divide-white/15">
            {innovationAreas.slice(0, 4).map((a) => (
              <li key={a.id}><Link to={`/innovation/#${a.id}`} className="block py-3 hover:text-white"><span className="block font-semibold text-white">{a.title}</span><span className="text-sm">{a.stage}, {brandBySlug[a.brand].name}</span></Link></li>
            ))}
          </ul>
          <Link to="/innovation/" className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan"><span className="rule">See all innovation</span><ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </div>
    </div>
  )
}
