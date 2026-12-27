import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { buildStages } from '../../data/brand-extras.js'

// A house drawn in stages. Each group appears once its stage is reached.
function House({ stage }) {
  const on = (n) => `transition duration-700 ease-out-soft ${stage >= n ? '' : 'translate-y-2.5 opacity-0'}`
  return (
    <svg viewBox="0 0 520 380" className="w-full" role="img" aria-label={`Drawing of a house at the stage: ${buildStages[stage].title}`}>
      <line x1="20" y1="290" x2="500" y2="290" stroke="#0b1220" strokeWidth="2" />
      <g><path d="M60 290v-18M460 290v-18" stroke="#e08a1e" strokeWidth="3" /><path d="M60 276h400" stroke="#e08a1e" strokeWidth="1.5" strokeDasharray="6 6" /><path d="M20 310c80 10 160-6 240 4s160-4 240 2M20 340c90-8 180 10 260 0s150 8 220 0" stroke="#94a3b8" strokeWidth="1.5" fill="none" /></g>
      <g className={`transition-opacity duration-500 ${stage === 0 ? 'opacity-30' : stage === 1 ? '' : stage < 4 ? 'opacity-40' : 'opacity-0'}`}><path d="M120 290V130h280v160M120 210h280M100 130l160-74 160 74" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="5 5" /></g>
      <g className={on(2)}>{[120, 210, 300, 390].map((x) => <g key={x}><rect x={x - 16} y="318" width="42" height="12" fill="#64748b" /><rect x={x - 3} y="290" width="16" height="30" fill="#94a3b8" /></g>)}<rect x="112" y="284" width="296" height="10" fill="#64748b" /></g>
      <g className={on(3)}><rect x="120" y="204" width="280" height="10" fill="#94a3b8" /><rect x="120" y="126" width="280" height="10" fill="#94a3b8" />{[120, 210, 300, 390].map((x) => <rect key={x} x={x} y="136" width="10" height="148" fill="#94a3b8" />)}<path d="M100 130l160-74 160 74z" fill="none" stroke="#94a3b8" strokeWidth="8" strokeLinejoin="round" /></g>
      <g className={on(4)}><rect x="116" y="134" width="288" height="150" fill="#fff" stroke="#0b1220" strokeWidth="2" /><path d="M92 134l168-80 168 80z" fill="#1e40af" />{[[146, 156], [230, 156], [318, 156], [146, 226], [318, 226]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="56" height="36" rx="2" fill="#bfdbfe" stroke="#0b1220" strokeWidth="1.5" />)}<rect x="236" y="216" width="46" height="68" rx="2" fill="#e08a1e" /><path d="M116 210h288" stroke="#cbd5e1" strokeWidth="3" /></g>
      <g className={on(5)}>{[[70, 34], [448, 30]].map(([x, r]) => <g key={x}><rect x={x - 3} y="250" width="6" height="40" fill="#8a6b4d" /><circle cx={x} cy="238" r={r} fill="#3f9f6b" /></g>)}<path d="M259 284l-30 60M259 284l30 60" stroke="#cbd5e1" strokeWidth="10" /><circle cx="274" cy="252" r="3" fill="#fff" /></g>
    </svg>
  )
}

export default function BuildStages() {
  const [stage, setStage] = useState(0)
  const s = buildStages[stage]
  const btn = 'inline-flex size-12 items-center justify-center rounded-full bg-white ring-1 ring-line transition-colors hover:bg-navy hover:text-white aria-disabled:pointer-events-none aria-disabled:opacity-40'
  const go = (d) => setStage((n) => Math.min(Math.max(n + d, 0), buildStages.length - 1))
  return (
    <section className="blueprint section border-y border-line bg-wash" aria-labelledby="sig-title">
      <div className="wrap">
        <h2 id="sig-title" className="title max-w-3xl">Watch a house go up, stage by stage</h2>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <House stage={stage} />
          <div>
            <div aria-live="polite" className="lg:min-h-64">
              <p className="font-semibold text-electric">Stage {stage + 1} of {buildStages.length}</p>
              <h3 className="heading mt-2">{s.title}</h3>
              <p className="lead mt-4">{s.text}</p>
              <p className="mt-4 border-l-4 border-[#e08a1e] pl-4 font-medium text-navy">{s.ask}</p>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <button type="button" className={btn} aria-disabled={stage === 0} onClick={() => go(-1)} aria-label="Previous stage"><ArrowLeft aria-hidden="true" className="size-5" /></button>
              <button type="button" className={btn} aria-disabled={stage === buildStages.length - 1} onClick={() => go(1)} aria-label="Next stage"><ArrowRight aria-hidden="true" className="size-5" /></button>
            </div>
          </div>
        </div>
        <ol className="mt-12 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-6">
          {buildStages.map((x, i) => (
            <li key={x.title}><button type="button" aria-current={i === stage ? 'step' : undefined} onClick={() => setStage(i)} className={`min-h-14 w-full border-t-[3px] pt-3 text-left font-semibold transition-colors ${i <= stage ? 'border-electric text-navy' : 'border-slate-300 text-slate-600 hover:border-electric'}`}>{x.title}</button></li>
          ))}
        </ol>
        <div className="sr-only">{buildStages.map((x) => <p key={x.title}>{x.title}: {x.text} {x.ask}</p>)}</div>
      </div>
    </section>
  )
}
