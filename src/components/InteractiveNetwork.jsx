import { useState } from 'react'
import { Link } from 'react-router'
import { brands, brandBySlug } from '../data/brands.js'
import { brandDetails } from '../data/brand-details.js'

const R = 38
const round = (n) => Math.round(n * 100) / 100
const points = Object.fromEntries(brands.map((b, i) => {
  const a = (i / brands.length) * Math.PI * 2 - Math.PI / 2
  return [b.slug, { x: round(50 + R * Math.cos(a)), y: round(50 + R * Math.sin(a)) }]
}))
const edges = brands.flatMap((b) => brandDetails[b.slug].related.map((r) => [b.slug, r.slug]))

// Shows which brands support one another. The text panel carries the same information.
export default function InteractiveNetwork() {
  const [active, setActive] = useState('builders')
  const brand = brandBySlug[active]
  const { related } = brandDetails[active]
  const linked = new Set(related.map((r) => r.slug))
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div className="relative mx-auto aspect-square w-full max-w-xl">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
          {edges.map(([a, b]) => {
            const lit = a === active
            return <line key={a + b} x1={points[a].x} y1={points[a].y} x2={points[b].x} y2={points[b].y} stroke={lit ? '#06B6D4' : '#33415588'} strokeWidth={lit ? 0.7 : 0.25} className="transition-all duration-300" />
          })}
        </svg>
        {brands.map((b) => (
          <button
            key={b.slug}
            type="button"
            aria-pressed={b.slug === active}
            onClick={() => setActive(b.slug)}
            style={{ left: `${points[b.slug].x}%`, top: `${points[b.slug].y}%` }}
            className={`absolute flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center rounded-full px-3 text-center text-xs font-semibold whitespace-nowrap transition-colors duration-300 sm:px-4 sm:text-sm ${b.slug === active ? 'bg-cyan text-navy' : linked.has(b.slug) ? 'bg-white text-navy' : 'bg-slate-700 text-white hover:bg-slate-600'}`}
          >
            {b.name.replace('Poeage ', '')}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h3 className="heading">{brand.name} works with</h3>
        <ul className="mt-6 divide-y divide-white/15 border-y border-white/15">
          {related.map((r) => (
            <li key={r.slug} className="py-4 text-slate-300">
              <Link to={brandBySlug[r.slug].path} className="font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-cyan">{brandBySlug[r.slug].name}</Link>
              {' '}for {r.why}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
