import { useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { crmLeads, crmStages } from '../../data/brand-extras.js'

export default function PipelineDemo() {
  const [leads, setLeads] = useState(crmLeads)
  const [note, setNote] = useState('')
  const last = crmStages.length - 1
  const move = (lead, d) => {
    const stage = lead.stage + d
    if (stage < 0 || stage > last) return
    setLeads(leads.map((l) => (l.id === lead.id ? { ...l, stage } : l)))
    setNote(`${lead.name} moved to ${crmStages[stage].name}. Next step: ${crmStages[stage].next}.`)
  }
  const btn = 'inline-flex size-11 items-center justify-center rounded-full text-navy ring-1 ring-line transition-colors hover:bg-navy hover:text-white aria-disabled:pointer-events-none aria-disabled:opacity-30'
  return (
    <section className="section bg-white" aria-labelledby="sig-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><h2 id="sig-title" className="title max-w-3xl">Move a lead and see what happens next</h2><p className="lead mt-5 max-w-2xl">Every stage has one next step, so nobody has to remember it. This is a small demonstration with sample leads.</p></div>
          <button type="button" onClick={() => { setLeads(crmLeads); setNote('The sample leads are back at the start.') }} className="link inline-flex min-h-11 items-center gap-2"><RotateCcw aria-hidden="true" className="size-4" />Start again</button>
        </div>
        <ol className="mt-12 grid gap-3 md:grid-cols-5">
          {crmStages.map((s, i) => {
            const here = leads.filter((l) => l.stage === i)
            return (
              <li key={s.name} className={`rounded-card p-3 transition-colors duration-300 md:min-h-80 ${i === last ? 'bg-[#e6f5ec]' : 'bg-wash'}`}>
                <div className="flex items-baseline justify-between px-2 py-1.5"><h3 className="font-display font-bold">{s.name}</h3><span className="text-sm text-slate-600"><span className="sr-only">Leads: </span>{here.length}</span></div>
                <p className="px-2 pb-3 text-sm text-slate-600">{s.next}</p>
                {here.map((l) => (
                  <article key={l.id} className="mb-2 rounded-control bg-white p-4 shadow-sm ring-1 ring-line">
                    <h4 className="font-semibold text-navy">{l.name}</h4>
                    <p className="mt-1 text-sm text-slate-600">{l.source}, {l.owner}</p>
                    <div className="mt-3 flex gap-2">
                      <button type="button" className={btn} aria-disabled={i === 0} aria-label={`Move ${l.name} back`} onClick={() => move(l, -1)}><ArrowLeft aria-hidden="true" className="size-4" /></button>
                      <button type="button" className={btn} aria-disabled={i === last} aria-label={`Move ${l.name} forward`} onClick={() => move(l, 1)}><ArrowRight aria-hidden="true" className="size-4" /></button>
                    </div>
                  </article>
                ))}
              </li>
            )
          })}
        </ol>
        <p role="status" className="mt-5 min-h-7 font-medium text-navy">{note}</p>
      </div>
    </section>
  )
}
