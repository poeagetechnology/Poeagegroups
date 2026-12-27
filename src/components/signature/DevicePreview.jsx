import { useState } from 'react'
import { Monitor, Smartphone, Tablet } from 'lucide-react'

const devices = [['Phone', Smartphone, 320], ['Tablet', Tablet, 600], ['Desktop', Monitor, 1040]]

// The sample page is real HTML inside a container query, so it truly re-flows.
function SamplePage({ clear }) {
  return (
    <div className="@container bg-white text-left text-[0.8rem] leading-snug text-ink" inert>
      <div className="flex items-center justify-between border-b border-line px-4 py-3"><b className="font-display text-sm text-navy">Sample Clinic</b><span className="hidden gap-4 @lg:flex"><span>Services</span><span>Doctors</span><span>Contact</span></span><span className="h-3 w-5 border-y-2 border-navy @lg:hidden" /></div>
      <div className={`grid gap-4 p-4 @lg:p-7 ${clear ? '@lg:grid-cols-[1.3fr_1fr]' : ''}`}>
        {clear ? (
          <>
            <div><p className="font-display text-xl leading-tight font-bold text-navy @lg:text-3xl">Family doctor in Gandhi Street, open until 8 pm</p><p className="mt-2 text-slate-700">General check-ups, vaccinations and lab tests. No appointment needed before noon.</p><div className="mt-4 flex flex-wrap gap-2"><span className="rounded-md bg-blue px-3 py-2 font-semibold text-white">Call the clinic</span><span className="rounded-md px-3 py-2 font-semibold text-navy ring-1 ring-slate-400">Get directions</span></div></div>
            <div className="rounded-lg bg-wash p-4"><b className="text-navy">Today</b><p className="mt-1">9:00 to 13:00</p><p>16:00 to 20:00</p></div>
          </>
        ) : (
          <div className="rounded-lg bg-slate-700 px-4 py-10 text-center text-white @lg:py-20"><p className="font-display text-xl font-bold @lg:text-3xl">Welcome to our website</p><p className="mt-2">We are committed to excellence and quality care.</p><span className="mt-4 inline-block rounded-md bg-white px-3 py-2 font-semibold text-navy">Learn more</span></div>
        )}
      </div>
      <div className="grid gap-3 px-4 pb-5 @lg:grid-cols-3 @lg:px-7">{(clear ? ['Check-up and consultation', 'Vaccination for children', 'Blood and sugar tests'] : ['Our vision', 'Our mission', 'Our values']).map((t) => <div key={t} className="rounded-lg p-3 ring-1 ring-line"><b className="text-navy">{t}</b></div>)}</div>
    </div>
  )
}

export default function DevicePreview() {
  const [device, setDevice] = useState(2)
  const [clear, setClear] = useState(false)
  return (
    <section className="section bg-white" aria-labelledby="sig-title">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div><h2 id="sig-title" className="title max-w-2xl">Can a visitor get an answer in five seconds?</h2><p className="lead mt-5 max-w-2xl">The same small business, two first screens. Switch between them, then shrink it to a phone.</p></div>
          <div className="flex flex-wrap gap-3">
            <div role="group" aria-label="First screen" className="inline-flex rounded-full bg-wash p-1">{[['Usual version', false], ['Answer first', true]].map(([l, v]) => <button key={l} type="button" aria-pressed={clear === v} onClick={() => setClear(v)} className={`min-h-11 rounded-full px-4 font-semibold transition-colors ${clear === v ? 'bg-blue text-white' : 'text-navy hover:text-electric'}`}>{l}</button>)}</div>
            <div role="group" aria-label="Screen size" className="hidden rounded-full bg-wash p-1 sm:inline-flex">{devices.map(([l, Icon], i) => <button key={l} type="button" aria-pressed={device === i} aria-label={l} onClick={() => setDevice(i)} className={`inline-flex size-11 items-center justify-center rounded-full transition-colors ${device === i ? 'bg-blue text-white' : 'text-navy hover:text-electric'}`}><Icon aria-hidden="true" className="size-5" /></button>)}</div>
          </div>
        </div>
        <div className="mt-12 flex min-h-[29rem] items-start justify-center rounded-panel bg-wash p-4 md:p-10">
          <div className="w-full overflow-hidden rounded-card shadow-overlay ring-1 ring-slate-300 transition-[max-width] duration-700 ease-out-soft" style={{ maxWidth: devices[device][2] }}>
            <div aria-hidden="true" className="flex gap-1.5 bg-slate-200 px-4 py-2.5"><span className="size-2.5 rounded-full bg-slate-400" /><span className="size-2.5 rounded-full bg-slate-400" /><span className="size-2.5 rounded-full bg-slate-400" /></div>
            <SamplePage clear={clear} />
          </div>
        </div>
        <p aria-live="polite" className="mt-6 max-w-3xl text-slate-700">{clear ? 'Answer first: the location, hours, services and phone number are visible before anyone scrolls, on every size of screen.' : 'Usual version: pleasant, but a visitor still does not know what is offered, where it is or whether it is open.'} The clinic is invented for this example.</p>
      </div>
    </section>
  )
}
