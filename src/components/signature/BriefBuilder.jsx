import { useId, useState } from 'react'
import { ArrowDown, Copy } from 'lucide-react'
import { sendToForm } from '../../lib/prefill.js'
import { toast } from '../../lib/toast.js'
import { Button } from '../ui.jsx'

const roles = ['Machine operators', 'Helpers and packers', 'Tailors', 'Site labour', 'Supervisors', 'Office staff', 'Drivers']
const shifts = ['day shift', 'night shift', 'rotating shifts']
const terms = ['permanent roles', 'about one month', 'about three months', 'six months or more']
const extras = ['Accommodation', 'Transport', 'Food']

export default function BriefBuilder() {
  const id = useId()
  const [f, setF] = useState({ role: roles[0], count: 10, shift: shifts[0], term: terms[2], place: '', wage: '', extras: [] })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const toggle = (x) => setF({ ...f, extras: f.extras.includes(x) ? f.extras.filter((y) => y !== x) : [...f.extras, x] })
  const n = Math.min(Math.max(Math.round(Number(f.count)) || 1, 1), 9999)
  const missing = [!f.place.trim() && 'location', !f.wage.trim() && 'wage range'].filter(Boolean)
  const brief = [
    `Role: ${f.role}, ${n} ${n === 1 ? 'person' : 'people'}.`,
    `Shift: ${f.shift}. Duration: ${f.term}.`,
    `Location: ${f.place.trim() || 'to be confirmed'}. Wage range: ${f.wage.trim() || 'to be confirmed'}.`,
    `Provided by us: ${f.extras.length ? f.extras.join(', ').toLowerCase() : 'none of accommodation, transport or food'}.`,
  ].join('\n')
  const copy = () => navigator.clipboard.writeText(brief).then(() => toast('Brief copied'), () => toast('Copying was blocked. Select the text instead.'))
  const Select = ({ k, label, list }) => <div><label htmlFor={`${id}${k}`} className="mb-1.5 block font-semibold text-navy">{label}</label><select id={`${id}${k}`} className="field" value={f[k]} onChange={set(k)}>{list.map((o) => <option key={o} value={o}>{o[0].toUpperCase() + o.slice(1)}</option>)}</select></div>
  return (
    <section className="section bg-white" aria-labelledby="sig-title">
      <div className="wrap">
        <h2 id="sig-title" className="title max-w-3xl">Write your manpower brief here</h2>
        <p className="lead mt-5 max-w-2xl">Choose what you know. The brief on the right updates as you go, and you can send it with your enquiry.</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <form onSubmit={(e) => e.preventDefault()} aria-label="Manpower brief" className="grid content-start gap-5 sm:grid-cols-2">
            {Select({ k: 'role', label: 'Role', list: roles })}
            <div><label htmlFor={`${id}count`} className="mb-1.5 block font-semibold text-navy">Number of people</label><input id={`${id}count`} type="number" min="1" max="9999" className="field" value={f.count} onChange={set('count')} /></div>
            {Select({ k: 'shift', label: 'Shift', list: shifts })}
            {Select({ k: 'term', label: 'Duration', list: terms })}
            <div><label htmlFor={`${id}place`} className="mb-1.5 block font-semibold text-navy">Location</label><input id={`${id}place`} className="field" maxLength={80} placeholder="Town or industrial area" value={f.place} onChange={set('place')} /></div>
            <div><label htmlFor={`${id}wage`} className="mb-1.5 block font-semibold text-navy">Wage range</label><input id={`${id}wage`} className="field" maxLength={60} placeholder="Per day or per month" value={f.wage} onChange={set('wage')} /></div>
            <fieldset className="sm:col-span-2"><legend className="mb-2 font-semibold text-navy">What will you provide?</legend><div className="flex flex-wrap gap-2">{extras.map((x) => <label key={x} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-4 ring-1 ring-slate-400 transition-colors has-checked:bg-navy has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-electric"><input type="checkbox" className="size-4 accent-cyan" checked={f.extras.includes(x)} onChange={() => toggle(x)} />{x}</label>)}</div></fieldset>
          </form>
          <div className="self-start rounded-panel bg-[#e8f6f4] p-7 md:p-9">
            <h3 className="sub">Your brief</h3>
            <p aria-live="polite" className="mt-4 text-lg leading-8 whitespace-pre-line text-navy">{brief}</p>
            {missing.length > 0 && <p className="mt-4 text-base text-slate-700">Still open: {missing.join(' and ')}. Candidates usually ask about {missing.length > 1 ? 'these' : 'this'} first.</p>}
            <div className="mt-7 flex flex-wrap gap-3">
              <Button type="button" onClick={() => sendToForm(brief)}>Add to my enquiry<ArrowDown aria-hidden="true" className="size-4" /></Button>
              <Button type="button" variant="outline" onClick={copy}><Copy aria-hidden="true" className="size-4" />Copy</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
