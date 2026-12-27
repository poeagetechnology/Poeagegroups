import { useState } from 'react'
import { hubJourney, hubRoles } from '../../data/brand-extras.js'

export default function MarketJourney() {
  const [role, setRole] = useState(0)
  return (
    <section className="section bg-[#fff4f0]" aria-labelledby="sig-title">
      <div className="wrap">
        <h2 id="sig-title" className="title max-w-3xl">One order, seen from three sides</h2>
        <p className="lead mt-5 max-w-2xl">This is the workflow Poeage Hub is being built around. Choose a side to follow it.</p>
        <div role="group" aria-label="Choose a side" className="mt-8 inline-flex rounded-full bg-white p-1 ring-1 ring-line">
          {hubRoles.map((r, i) => <button key={r} type="button" aria-pressed={i === role} onClick={() => setRole(i)} className={`min-h-11 rounded-full px-4 font-semibold transition-colors sm:px-6 ${i === role ? 'bg-[#b93815] text-white' : 'text-navy hover:text-[#b93815]'}`}>{r}</button>)}
        </div>
        <table className="mt-10 block w-full border-separate border-spacing-0 text-left md:table">
          <thead className="sr-only md:not-sr-only"><tr><th scope="col" className="py-3 pr-6 text-navy md:w-44">Stage</th>{hubRoles.map((r, i) => <th key={r} scope="col" className={`px-6 py-3 transition-colors ${i === role ? 'rounded-t-card bg-white text-[#b93815]' : 'text-slate-600'}`}>{r}</th>)}</tr></thead>
          <tbody className="block md:table-row-group">
            {hubJourney.map((row, n) => (
              <tr key={row.stage} className="block border-b border-[#f3d3c8] py-5 md:table-row md:py-0">
                <th scope="row" className="block font-display text-xl font-bold text-navy md:table-cell md:border-t md:border-[#f3d3c8] md:py-6 md:pr-6 md:align-top">{row.stage}</th>
                {row.cells.map((c, i) => <td key={c} className={`mt-1 md:table-cell md:border-t md:border-[#f3d3c8] md:px-6 md:py-6 md:align-top transition-colors ${i === role ? 'block bg-transparent font-medium text-navy md:bg-white' : 'hidden text-slate-600'} ${i === role && n === hubJourney.length - 1 ? 'md:rounded-b-card' : ''}`}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8 text-slate-700">Poeage Hub is in development, so details may change before it opens to sellers.</p>
      </div>
    </section>
  )
}
