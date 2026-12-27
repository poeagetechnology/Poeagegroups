import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { analyticsConfigured, getConsent, setConsent } from '../lib/analytics.js'
import { Button } from './ui.jsx'

export default function ConsentBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!analyticsConfigured) return
    setShow(!getConsent())
    const reopen = () => setShow(true)
    window.addEventListener('poeage:cookie-settings', reopen)
    return () => window.removeEventListener('poeage:cookie-settings', reopen)
  }, [])
  if (!show) return null
  const choose = (v) => { setConsent(v); setShow(false) }
  return (
    <section aria-label="Cookie choice" className="no-print fixed inset-x-3 bottom-3 z-50 rounded-2xl bg-white p-5 shadow-2xl ring-1 ring-line sm:right-auto sm:left-5 sm:max-w-md">
      <p className="text-base">We would like to use analytics cookies to see which pages are useful. They stay off unless you accept. <Link to="/cookie-policy/" className="link">Cookie policy</Link></p>
      <div className="mt-4 flex gap-3">
        <Button type="button" onClick={() => choose('granted')} className="flex-1">Accept</Button>
        <Button type="button" variant="outline" onClick={() => choose('denied')} className="flex-1">Decline</Button>
      </div>
    </section>
  )
}
