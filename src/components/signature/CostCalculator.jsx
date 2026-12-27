import { useId, useState } from 'react'

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const fields = [
  { k: 'spend', label: 'Monthly advertising budget', min: 5000, max: 300000, step: 5000, show: inr.format },
  { k: 'cpc', label: 'Cost of one click', min: 2, max: 150, step: 1, show: inr.format },
  { k: 'rate', label: 'Visitors who send an enquiry', min: 0.5, max: 15, step: 0.5, show: (v) => `${v}%` },
  { k: 'close', label: 'Enquiries that become customers', min: 1, max: 60, step: 1, show: (v) => `${v}%` },
]

export default function CostCalculator() {
  const id = useId()
  const [v, setV] = useState({ spend: 30000, cpc: 20, rate: 3, close: 20 })
  const visits = v.spend / v.cpc, enquiries = visits * v.rate / 100, customers = enquiries * v.close / 100
  const better = v.spend / (visits * (v.rate + 1) / 100)
  const funnel = [['Visits', visits], ['Enquiries', enquiries], ['Customers', customers]]
  return (
    <section className="section bg-[#fdf2f6]" aria-labelledby="sig-title">
      <div className="wrap">
        <h2 id="sig-title" className="title max-w-3xl">What does one enquiry cost you?</h2>
        <p className="lead mt-5 max-w-2xl">Move the sliders to your own figures. The starting values are only an example, not a forecast.</p>
        <div className="mt-12 grid gap-10 rounded-panel bg-white p-6 ring-1 ring-line md:p-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-8">
            {fields.map((f) => (
              <div key={f.k}>
                <div className="flex items-baseline justify-between gap-4"><label htmlFor={id + f.k} className="font-semibold text-navy">{f.label}</label><output htmlFor={id + f.k} className="font-display text-xl font-bold text-[#a91e50] tabular-nums">{f.show(v[f.k])}</output></div>
                <input id={id + f.k} type="range" min={f.min} max={f.max} step={f.step} value={v[f.k]} aria-valuetext={f.show(v[f.k])} onChange={(e) => setV({ ...v, [f.k]: Number(e.target.value) })} className="mt-3 h-6 w-full accent-[#d6336c]" />
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            <p className="text-slate-700">Cost per enquiry</p>
            <p className="font-display text-6xl font-bold tracking-tight text-navy tabular-nums">{inr.format(v.spend / enquiries)}</p>
            <p className="mt-2 text-slate-700">and {inr.format(v.spend / customers)} for each new customer.</p>
            <dl className="mt-8 space-y-3">
              {funnel.map(([l, n], i) => <div key={l} className="grid grid-cols-[6rem_1fr_4.5rem] items-center gap-3"><dt className="text-slate-700">{l}</dt><dd aria-hidden="true" className="h-3 rounded-full bg-[#fbe0ea]"><span className="block h-full min-w-1 rounded-full bg-[#d6336c] transition-[width] duration-500 ease-out-soft" style={{ width: `${i ? Math.max(100 * (n / visits) ** 0.4, 2) : 100}%` }} /></dd><dd className="text-right font-semibold text-navy tabular-nums">{n < 10 ? n.toFixed(1) : num.format(n)}</dd></div>)}
            </dl>
            <p className="mt-8 border-t border-line pt-6 text-navy">If one more visitor in a hundred enquired, each enquiry would cost {inr.format(better)}. A clearer page often does more than a larger budget.</p>
          </div>
        </div>
        <p className="mt-5 text-sm text-slate-600">Bars are scaled so that small numbers stay visible.</p>
      </div>
    </section>
  )
}
