import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { brands } from '../data/brands.js'
import { ENQUIRY_TYPES, TIMELINES, validateEnquiry } from '../lib/validate-enquiry.js'
import { track } from '../lib/analytics.js'
import { Button, Email, Phone } from './ui.jsx'

const TURNSTILE = import.meta.env.VITE_TURNSTILE_SITE_KEY

function Field({ id, name, label, optional, error, as: Tag = 'input', hint, className = '', children, ...rest }) {
  const describedBy = [error && `${id}-${name}-e`, hint && `${id}-${name}-h`].filter(Boolean).join(' ') || undefined
  return (
    <div className={className}>
      <label htmlFor={`${id}-${name}`} className="mb-1.5 block text-base font-semibold text-navy">{label}{optional && <span className="font-normal text-slate-600"> (optional)</span>}</label>
      <Tag id={`${id}-${name}`} name={name} className="field" aria-invalid={error ? 'true' : undefined} aria-describedby={describedBy} {...rest}>{children}</Tag>
      {hint && <p id={`${id}-${name}-h`} className="mt-1.5 text-sm text-slate-600">{hint}</p>}
      {error && <p id={`${id}-${name}-e`} className="mt-1.5 text-sm font-medium text-red-700">{error}</p>}
    </div>
  )
}

const subjectLabel = { general: 'Subject', partnership: 'Kind of partnership', product: 'Which product?', service: 'Which service?', career: 'Role or field of interest' }
const messageHint = {
  partnership: 'What you would bring, and what you would like from Poeage.',
  service: 'The problem, the size of the work and anything already decided.',
}

// The questions change with the kind of enquiry. `choose` shows the choice; otherwise the
// page has already decided it. `subjects` turns the subject into a list.
export default function EnquiryForm({ brand = '', type: initialType = 'general', choose = false, subjects, messageLabel = 'What do you need?', hint }) {
  const [type, setType] = useState(initialType)
  const [message, setMessage] = useState('')
  const id = useId()
  const form = useRef(null)
  const started = useRef(0)
  const status = useRef(null)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle')

  useEffect(() => { started.current = Date.now() }, [])
  useEffect(() => { if (state === 'sent' || state === 'failed') status.current?.focus() }, [state])

  useEffect(() => {
    const fill = (e) => setMessage((m) => (m.trim() ? `${m.trim()}\n\n${e.detail.message}` : e.detail.message))
    window.addEventListener('poeage:prefill', fill)
    return () => window.removeEventListener('poeage:prefill', fill)
  }, [])

  const loadTurnstile = () => {
    if (!TURNSTILE || document.getElementById('cf-turnstile')) return
    const s = document.createElement('script')
    s.id = 'cf-turnstile'
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
    s.async = true
    document.head.append(s)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (state === 'sending') return
    const data = Object.fromEntries(new FormData(form.current))
    const found = validateEnquiry(data).errors
    setErrors(found)
    const first = [...form.current.elements].find((el) => found[el.name])
    if (first) return first.focus()
    setState('sending')
    try {
      const res = await fetch('/api/enquiry/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - started.current, page: window.location.pathname }),
      })
      const body = await res.json().catch(() => ({}))
      if (res.status === 422) {
        setErrors(body.errors ?? {})
        setState('idle')
        return
      }
      if (!res.ok || !body.ok) throw new Error('not accepted')
      setState('sent')
      track('generate_lead', { brand: data.brand || 'group', form_type: type })
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div ref={status} tabIndex={-1} role="status" className="rounded-2xl bg-white p-8 ring-1 ring-line">
        <h3 className="heading">Your message has been sent</h3>
        <p className="mt-3 text-slate-700">Thank you. It has reached the Poeage Group team, who will reply using the contact details you gave. If it is urgent, call <Phone place="form-success" />.</p>
      </div>
    )
  }

  const { fields, required } = ENQUIRY_TYPES[type]
  const has = (name) => fields.includes(name)
  const f = (name) => ({ id, name, error: errors[name] })
  const hiddenBrand = Boolean(brand) && !choose
  // An odd number of short fields would leave a hole in the two-column grid.
  const wide = (3 + fields.length - (hiddenBrand && has('brand') ? 1 : 0)) % 2 ? 'sm:col-span-2' : ''
  const need = (name) => (required.includes(name) ? { required: true } : { optional: true })
  return (
    <form ref={form} onSubmit={submit} onFocus={loadTurnstile} noValidate method="post" action="/api/enquiry/" className="grid gap-5 rounded-2xl bg-white p-6 ring-1 ring-line sm:grid-cols-2 sm:p-8">
      {choose ? (
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 font-semibold text-navy">What is it about?</legend>
          <div className="flex flex-wrap gap-2">
            {Object.entries(ENQUIRY_TYPES).map(([k, t]) => (
              <label key={k} className="relative flex min-h-11 cursor-pointer items-center rounded-full bg-white px-4 font-medium text-navy ring-1 ring-slate-400 transition-colors hover:ring-electric has-checked:bg-navy has-checked:text-white has-checked:ring-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-electric">
                <input type="radio" name="type" value={k} checked={type === k} onChange={() => { setType(k); setErrors({}) }} className="sr-only" />{t.label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : <input type="hidden" name="type" value={type} />}
      <Field {...f('name')} label="Name" autoComplete="name" required maxLength={100} />
      <Field {...f('email')} label="Email" type="email" autoComplete="email" required maxLength={200} />
      <Field {...f('phone')} label="Phone" optional type="tel" autoComplete="tel" maxLength={20} />
      {has('company') && <Field {...f('company')} {...need('company')} label={type === 'partnership' ? 'Organisation' : 'Company'} autoComplete="organization" maxLength={150} />}
      {has('brand') && (hiddenBrand
        ? <input type="hidden" name="brand" value={brand} />
        : <Field {...f('brand')} {...need('brand')} as="select" label="Brand" defaultValue={brand}><option value="">Choose a brand</option>{brands.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}</Field>)}
      {has('subject') && (subjects
        ? <Field {...f('subject')} {...need('subject')} className={wide} as="select" label={subjectLabel[type]} defaultValue=""><option value="">Not sure yet</option>{subjects.map((s) => <option key={s}>{s}</option>)}<option>Something else</option></Field>
        : <Field {...f('subject')} {...need('subject')} className={wide} label={subjectLabel[type]} maxLength={150} />)}
      {has('location') && <Field {...f('location')} optional label={type === 'career' ? 'Where you live' : 'Where is the work?'} maxLength={150} autoComplete={type === 'career' ? 'address-level2' : undefined} />}
      {has('timeline') && <Field {...f('timeline')} optional as="select" label="When?" defaultValue=""><option value="">Not decided</option>{TIMELINES.map((t) => <option key={t}>{t}</option>)}</Field>}
      {has('link') && <Field {...f('link')} optional type="url" label={type === 'career' ? 'Link to CV or portfolio' : 'Website'} placeholder="https://" maxLength={300} />}
      <Field {...f('message')} as="textarea" rows={5} label={type === 'career' ? 'About you' : messageLabel} hint={hint ?? messageHint[type]} required maxLength={4000} value={message} onChange={(e) => setMessage(e.target.value)} className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <div className="flex items-start gap-3">
          <input id={`${id}-consent`} type="checkbox" name="consent" value="yes" required aria-invalid={errors.consent ? 'true' : undefined} aria-describedby={errors.consent ? `${id}-consent-e` : undefined} className="mt-0.5 size-6 shrink-0 accent-blue" />
          <p><label htmlFor={`${id}-consent`}>Poeage Group may use these details to reply to me.</label> The <Link to="/privacy-policy/" className="link">privacy policy</Link> explains how they are kept.</p>
        </div>
        {errors.consent && <p id={`${id}-consent-e`} className="mt-1.5 text-sm font-medium text-red-700">{errors.consent}</p>}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {TURNSTILE && <div className="cf-turnstile sm:col-span-2" data-sitekey={TURNSTILE} />}
      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        <Button type="submit" aria-disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : type === 'career' ? 'Send your details' : 'Send enquiry'}</Button>
        {state === 'failed' && <p ref={status} tabIndex={-1} role="alert" className="font-medium text-red-700">Your message was not sent. Please try again, call <Phone place="form-error" /> or write to <Email place="form-error" />. What you typed is still here.</p>}
      </div>
    </form>
  )
}
