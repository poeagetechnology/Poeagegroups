import { useState } from 'react'
import { brands } from '../data/brands.js'
import { finePointer } from '../lib/motion.js'
import { short } from '../lib/text.js'
import { brandIcons } from './brand-icons.js'
import { ArrowLink } from './ui.jsx'
import Company3DCard from './Company3DCard.jsx'
import Poster from './Poster.jsx'

// Eight brands in one row. The open panel grows; the rest stay as labelled spines.
// Phones and tablets get plain cards, which need no interaction to read.
export default function BrandPanels() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <div className="@container mt-12 hidden lg:block">
      <ul className="flex h-[34rem] gap-2">
        {brands.map((b, i) => {
          const Icon = brandIcons[b.slug]
          const on = i === open
          return (
            <li key={b.slug} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && finePointer()) setOpen(i) }} style={{ background: `color-mix(in srgb, ${b.accent} ${on ? 14 : 9}%, #ffffff)` }} className={`relative min-w-0 overflow-hidden rounded-panel transition-[flex-grow,background-color] duration-700 ease-out-soft ${on ? 'grow-[7.5]' : 'grow'} basis-0`}>
              <button type="button" aria-expanded={on} aria-controls={`panel-${b.slug}`} onClick={() => setOpen(i)} className={`absolute inset-0 z-10 flex flex-col items-center justify-between py-6 transition-opacity duration-300 ${on ? 'pointer-events-none opacity-0' : ''}`} tabIndex={on ? -1 : 0}>
                <Icon aria-hidden="true" className="size-6 text-navy" />
                <span className="font-display text-lg font-bold whitespace-nowrap text-navy [writing-mode:vertical-rl] rotate-180">{short(b)}</span>
              </button>
              <div id={`panel-${b.slug}`} className={`flex h-full w-[calc((100cqw-3.5rem)*0.517)] flex-col p-8 transition-[opacity,visibility] duration-500 ${on ? 'delay-150' : 'invisible opacity-0 duration-150'}`}>
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-tight">{b.name}</h3>
                    <p className="mt-1 font-medium text-slate-600">{b.category}</p>
                  </div>
                  <Icon aria-hidden="true" className="size-8 text-navy" />
                </div>
                <div className="relative min-h-0 flex-1"><Poster id={b.slug} alt={b.model} sizes="520px" className="absolute inset-0 h-full! object-contain" /></div>
                <div className="flex items-end justify-between gap-10">
                  <p className="max-w-sm text-slate-700">{b.summary}</p>
                  <ArrowLink to={b.path} className="shrink-0">Explore {short(b)}</ArrowLink>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
        {brands.map((b) => <li key={b.slug}><Company3DCard brand={b} /></li>)}
      </ul>
    </>
  )
}
