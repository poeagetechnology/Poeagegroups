import { useEffect, useMemo, useRef } from 'react'
import { Link, Outlet, ScrollRestoration, useLocation, useMatches, useNavigation } from 'react-router'
import { group, nav, registeredCompany } from '../config/site.js'
import { brands } from '../data/brands.js'
import { useSeo } from '../lib/seo.js'
import { resolveSeo } from '../lib/resolve-seo.js'
import { track } from '../lib/analytics.js'
import { Email, Phone } from './ui.jsx'
import ConsentBanner from './ConsentBanner.jsx'
import Header, { Wordmark } from './Header.jsx'
import { ScrollTools, Toaster } from './interactions.jsx'

function FooterList({ title, items }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-base font-bold">{title}</h2>
      <ul className="mt-4 space-y-1">
        {items.map((i) => <li key={i.to}><Link to={i.to} className="inline-block py-1 text-slate-300 underline-offset-4 hover:text-white hover:underline">{i.label}</Link></li>)}
      </ul>
    </nav>
  )
}

function Footer() {
  const { erode, chennai } = group.offices
  return (
    <footer className="on-dark relative overflow-hidden bg-abyss text-slate-300">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_0.8fr_1.3fr] lg:py-20">
        <div>
          <Wordmark light />
          <p className="mt-6 max-w-xs font-display text-2xl leading-snug font-bold tracking-tight text-white">{group.statement}</p>
        </div>
        <FooterList title="Our companies" items={brands.map((b) => ({ to: b.path, label: b.name }))} />
        <FooterList title="Group" items={[...nav.slice(1), { to: '/leadership/', label: 'Leadership' }, { to: '/contact/', label: 'Contact' }]} />
        <div>
          <h2 className="text-base font-bold">Contact</h2>
          <address className="mt-4 space-y-4 not-italic">
            <p><Phone place="footer" className="text-white underline-offset-4 hover:underline" /><br /><Email place="footer" className="text-white underline-offset-4 hover:underline" /></p>
            <p>{erode.kind}<br />{erode.street}, {erode.locality}, {erode.region} {erode.postalCode}</p>
            <p>{chennai.label}<br />{chennai.kind}, meetings by appointment</p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-3 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>© 2026 {group.name}. Poeage Technology is operated by {registeredCompany.legalName}.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {[['/privacy-policy/', 'Privacy policy'], ['/terms-and-conditions/', 'Terms and conditions'], ['/cookie-policy/', 'Cookie policy']].map(([to, label]) => (
              <li key={to}><Link to={to} className="inline-block py-1 underline-offset-4 hover:text-white hover:underline">{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

// Plain #anchors keep the browser's own focus handling. They create history entries without a
// state, which the router would treat as the first page and scroll back to its old position.
const scrollKey = (location) => (location.key === 'default' && !window.history.state ? `anchor-${performance.now()}` : location.key)

export default function Layout() {
  const matches = useMatches()
  const { pathname } = useLocation()
  const navigation = useNavigation()
  const main = useRef(null)
  const firstPath = useRef(pathname)
  const seo = useMemo(() => resolveSeo(matches), [matches])
  useSeo(seo)

  useEffect(() => {
    if (firstPath.current === pathname) return
    firstPath.current = null
    // Move focus so screen readers announce the new page.
    main.current?.focus({ preventScroll: true })
    track('page_view', { page_location: window.location.href, page_title: document.title })
  }, [pathname])

  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-lg bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
      <ScrollTools />
      <Header dark={seo?.dark} />
      <main id="main" ref={main} tabIndex={-1} aria-busy={navigation.state !== 'idle'} className="outline-none"><Outlet /></main>
      <Footer />
      <Toaster />
      <ConsentBanner />
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}
