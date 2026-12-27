import { useState } from 'react'
import { technologyExamples, technologyStages } from '../../data/brand-extras.js'

const spots = [[50, 9], [91, 50], [50, 91], [9, 50]]

export default function SignalLoop() {
  const [example, setExample] = useState(0)
  const [step, setStep] = useState(0)
  return (
    <section className="on-dark section bg-abyss text-slate-300" aria-labelledby="sig-title">
      <div className="wrap">
        <h2 id="sig-title" className="title max-w-3xl">Every system here follows the same loop</h2>
        <div role="group" aria-label="Choose an example" className="mt-8 flex flex-wrap gap-2">
          {technologyExamples.map((e, i) => <button key={e.label} type="button" aria-pressed={i === example} onClick={() => { setExample(i); setStep(0) }} className={`min-h-11 rounded-full px-5 font-medium transition-colors ${i === example ? 'bg-white text-navy' : 'text-white ring-1 ring-white/30 hover:ring-white'}`}>{e.label}</button>)}
        </div>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r="41" fill="none" stroke="rgb(255 255 255 / 0.16)" strokeWidth="0.6" />
              <circle cx="50" cy="50" r="41" fill="none" stroke="#06b6d4" strokeWidth="1.1" pathLength="4" strokeDasharray={`${step} 4`} className="transition-[stroke-dasharray] duration-700 ease-out-soft" />
            </svg>
            {technologyStages.map((s, i) => (
              <button key={s} type="button" aria-pressed={i === step} onClick={() => setStep(i)} style={{ left: `${spots[i][0]}%`, top: `${spots[i][1]}%` }} className={`absolute flex size-20 sm:size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-display text-lg font-bold transition duration-300 ${i === step ? 'scale-110 bg-cyan text-navy' : i < step ? 'bg-slate-700 text-white' : 'bg-navy text-white ring-1 ring-white/25 hover:ring-cyan'}`}>{s}</button>
            ))}
            <p aria-hidden="true" className="absolute inset-0 m-auto flex size-36 items-center justify-center text-center font-display text-xl leading-tight font-bold text-white">{technologyExamples[example].label}</p>
          </div>
          <ol className="space-y-1">
            {technologyExamples[example].steps.map((t, i) => (
              <li key={t}><button type="button" onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined} className={`w-full rounded-card p-5 text-left transition-colors duration-300 ${i === step ? 'bg-white/10' : 'hover:bg-white/5'}`}><span className="block font-display text-lg font-bold text-white">{technologyStages[i]}</span><span className="mt-1 block">{t}</span></button></li>
            ))}
          </ol>
        </div>
        <p className="mt-8 text-sm text-slate-400">Examples show how such systems work. They are not descriptions of completed projects.</p>
      </div>
    </section>
  )
}
