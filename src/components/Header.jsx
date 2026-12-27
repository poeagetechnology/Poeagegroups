import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ArrowRight, ChevronDown, Menu, Search, X } from 'lucide-react'
import { nav } from '../config/site.js'
import { brands } from '../data/brands.js'
import { finePointer } from '../lib/motion.js'
import { brandIcons } from './brand-icons.js'
import { Email, Phone } from './ui.jsx'
import { Tooltip } from './interactions.jsx'
import MegaMenu from './MegaMenu.jsx'
import Modal from './Modal.jsx'

const SearchPanel = lazy(() => import('./SearchPanel.jsx'))

export function Wordmark({ light }) {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Poeage Group, home">
      <img src="/mark.svg" width="38" height="38" alt="" />
      <span className={`font-display text-xl font-bold tracking-tight transition-colors ${light ? 'text-white' : 'text-navy'}`}>Poeage Group</span>
    </Link>
  )
}

function Drawer({ open, onClose, onSearch }) {
  const row = 'flex min-h-13 items-center justify-between py-2.5 font-display text-xl font-bold text-navy aria-[current=page]:text-electric'
  return (
    <Modal open={open} onClose={onClose} id="mobile-menu" label="Menu" style={{ '--from': 'translateX(100%)' }} className="fixed inset-y-0 right-0 left-auto m-0 h-dvh w-[min(26rem,100vw)] overflow-y-auto overscroll-contain bg-paper">
      <div className="flex h-18 items-center justify-between px-5">
        <span className="font-display text-lg font-bold text-navy">Menu</span>
        <button type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 inline-flex size-12 items-center justify-center"><X aria-hidden="true" /></button>
      </div>
      <nav aria-label="Mobile" className="px-5 pb-8">
        <button type="button" onClick={onSearch} className="mb-4 flex min-h-13 w-full items-center gap-3 rounded-control bg-white px-4 text-left text-slate-600 ring-1 ring-line"><Search aria-hidden="true" className="size-5 text-electric" />Search this website</button>
        <ul>
          {[...nav, { to: '/leadership/', label: 'Leadership' }, { to: '/contact/', label: 'Contact' }].map((n) => (
            <li key={n.to} className="border-b border-line">
              {n.mega ? (
                <details className="group">
                  <summary className={row}>{n.label}<ChevronDown aria-hidden="true" className="size-5 transition-transform duration-300 group-open:rotate-180" /></summary>
                  <ul className="pb-3">
                    {brands.map((b) => {
                      const Icon = brandIcons[b.slug]
                      return <li key={b.slug}><NavLink to={b.path} className="flex min-h-14 items-center gap-3 rounded-control px-2 py-2 aria-[current=page]:bg-wash"><Icon aria-hidden="true" className="size-5 shrink-0 text-electric" /><span><span className="block font-semibold text-navy">{b.name}</span><span className="block text-sm text-slate-600">{b.category}</span></span></NavLink></li>
                    })}
                    <li><Link to={n.to} className="link inline-flex min-h-12 items-center px-2">Compare all eight brands</Link></li>
                  </ul>
                </details>
              ) : <NavLink to={n.to} end={n.to === '/'} className={row}>{n.label}</NavLink>}
            </li>
          ))}
        </ul>
        <p className="mt-6 leading-9"><Phone place="menu" /><br /><Email place="menu" /></p>
      </nav>
    </Modal>
  )
}

export default function Header({ dark }) {
  const { pathname, hash } = useLocation()
  const [solid, setSolid] = useState(false)
  const [mega, setMega] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [searching, setSearching] = useState(false)
  const root = useRef(null), chevron = useRef(null), timer = useRef(0), hoveredAt = useRef(0)

  useEffect(() => { setMega(false); setDrawer(false) }, [pathname, hash])
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable
      if ((e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setDrawer(false)
        setSearching(true)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    if (!mega) return
    const onKey = (e) => { if (e.key === 'Escape') { setMega(false); chevron.current.focus() } }
    const onDown = (e) => { if (!root.current.contains(e.target)) setMega(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [mega])

  // A short delay lets the pointer cross to the panel without it flickering shut.
  const hover = (next) => (e) => {
    if (e.pointerType !== 'mouse' || !finePointer()) return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { if (next) hoveredAt.current = e.timeStamp; setMega(next) }, next ? 90 : 220)
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  // Hovering opens the menu, so the click that usually follows must not close it again.
  const onChevron = (e) => {
    clearTimeout(timer.current)
    setMega(!mega || e.timeStamp - hoveredAt.current < 700)
  }
  const closeSearch = useCallback(() => setSearching(false), [])

  const light = dark && !solid && !mega
  const text = light ? 'text-white' : 'text-navy hover:text-blue'
  const iconBtn = `inline-flex size-11 items-center justify-center rounded-full transition-colors ${light ? 'text-white hover:bg-white/15' : 'text-navy hover:bg-wash'}`
  return (
    <header ref={root} onBlur={(e) => { if (mega && e.relatedTarget && !root.current.contains(e.relatedTarget)) setMega(false) }} className={`sticky top-0 z-(--z-header) border-b transition-colors duration-300 ${mega ? 'border-line bg-white' : solid ? 'border-line bg-white/85 backdrop-blur-lg' : 'border-transparent bg-transparent'} ${light ? 'on-dark' : ''}`}>
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <Wordmark light={light} />
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {nav.map((n) => {
            const link = <NavLink to={n.to} end={n.to === '/'} className={`rule py-1.5 text-[0.975rem] font-medium whitespace-nowrap ${text}`}>{n.label}</NavLink>
            if (!n.mega) return <span key={n.to}>{link}</span>
            return (
              <span key={n.to} className="flex items-center" onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
                {link}
                <button ref={chevron} type="button" aria-expanded={mega} aria-controls="mega-menu" aria-label="Show all eight brands" onClick={onChevron} className={`inline-flex size-8 items-center justify-center rounded-full ${text}`}>
                  <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${mega ? 'rotate-180' : ''}`} />
                </button>
              </span>
            )
          })}
        </nav>
        <div className="flex items-center gap-1 xl:gap-3">
          <Tooltip label="Search (Ctrl K)"><button type="button" onClick={() => setSearching(true)} aria-label="Search this website" aria-keyshortcuts="Control+K" className={iconBtn}><Search aria-hidden="true" className="size-5" /></button></Tooltip>
          <Link to="/contact/" className={`group hidden min-h-11 items-center gap-2 rounded-control px-5 text-[0.975rem] font-semibold transition-colors sm:inline-flex ${light ? 'bg-white text-navy hover:bg-cyan' : 'bg-navy text-white hover:bg-electric'}`}>Contact<ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></Link>
          <button type="button" aria-expanded={drawer} aria-controls="mobile-menu" aria-label="Open menu" onClick={() => setDrawer(true)} className={`${iconBtn} -mr-2 size-12 xl:hidden`}><Menu aria-hidden="true" /></button>
        </div>
      </div>
      <div className="hidden xl:block" onPointerEnter={hover(true)} onPointerLeave={hover(false)}><MegaMenu id="mega-menu" open={mega} /></div>
      <Drawer open={drawer} onClose={() => setDrawer(false)} onSearch={() => { setDrawer(false); setSearching(true) }} />
      <Modal open={searching} onClose={closeSearch} label="Search" className="fixed inset-x-0 top-[max(1rem,8vh)] m-0 mx-auto max-h-[min(40rem,84dvh)] w-[min(46rem,calc(100vw-1.5rem))] overflow-hidden rounded-card bg-white shadow-overlay">
        {searching && <Suspense fallback={<p className="p-6 text-slate-600">Opening search…</p>}><SearchPanel onClose={closeSearch} /></Suspense>}
      </Modal>
    </header>
  )
}
