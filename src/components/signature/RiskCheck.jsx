import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { itChecks } from '../../data/brand-extras.js'
import { sendToForm } from '../../lib/prefill.js'
import { Button } from '../ui.jsx'

export default function RiskCheck() {
  const [answers, setAnswers] = useState({})
  const done = Object.keys(answers).length
  const risks = itChecks.filter((_, i) => answers[i] === 'no' || answers[i] === 'unsure').sort((a, b) => b.weight - a.weight)
  return (
    <section className="section border-y border-line bg-wash" aria-labelledby="sig-title">
      <div className="wrap grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <h2 id="sig-title" className="title">Six questions about your IT</h2>
          <p className="lead mt-5 max-w-xl">Answer what you can. Everything stays in your browser unless you choose to send it.</p>
          <div className="mt-10 border-t border-slate-300">
            {itChecks.map((c, i) => (
              <fieldset key={c.q} className="grid items-center gap-x-8 gap-y-3 border-b border-slate-300 py-5 md:grid-cols-[1fr_auto]">
                <legend className="contents"><span className="font-medium text-navy">{c.q}</span></legend>
                <div className="flex gap-1.5">
                  {['yes', 'no', 'unsure'].map((v) => <label key={v} className="flex min-h-11 cursor-pointer items-center rounded-full bg-white px-4 font-medium capitalize ring-1 ring-slate-300 transition-colors hover:ring-electric has-checked:bg-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-electric"><input type="radio" name={`it-${i}`} value={v} checked={answers[i] === v} onChange={() => setAnswers({ ...answers, [i]: v })} className="sr-only" />{v}</label>)}
                </div>
              </fieldset>
            ))}
          </div>
        </div>
        <div className="on-dark self-start rounded-panel bg-navy p-7 text-slate-300 md:p-9 lg:sticky lg:top-28">
          <h3 className="heading">What to fix first</h3>
          <div aria-live="polite" className="mt-5">
            {done === 0 && <p>Your list appears here as you answer, with the most serious item at the top.</p>}
            {done > 0 && !risks.length && <p>Nothing urgent so far{done === itChecks.length ? '. That is a strong position. Repeat the check in six months.' : ', with some questions still open.'}</p>}
            {risks.length > 0 && <ol className="divide-y divide-white/15">{risks.map((r) => <li key={r.q} className="py-4 first:pt-0"><strong className="block font-display text-lg text-white">{r.risk}</strong>{r.fix}</li>)}</ol>}
          </div>
          {risks.length > 0 && <Button type="button" variant="light" className="mt-6" onClick={() => sendToForm(`I used the IT check on your website. These points need attention:\n${risks.map((r) => `- ${r.risk}`).join('\n')}`)}>Ask about these<ArrowDown aria-hidden="true" className="size-4" /></Button>}
        </div>
      </div>
    </section>
  )
}
