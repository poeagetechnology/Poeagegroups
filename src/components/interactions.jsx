import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { ArrowLeft, ArrowRight, ArrowUp, Plus } from 'lucide-react'
import { finePointer, reducedMotion, scrollBehavior } from '../lib/motion.js'
import { onToast } from '../lib/toast.js'

// Leans a few pixels towards the pointer. The hit area itself does not move far enough to miss.
export function Magnetic({ children, strength = 0.18, className = '' }) {
  const ref = useRef(null)
  const move = (e) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`
  }
  return <span ref={ref} onPointerMove={move} onPointerLeave={() => { ref.current.style.transform = '' }} className={`inline-flex transition-transform duration-300 ease-out-soft ${className}`}>{children}</span>
}

// Tilts a card in 3D under a mouse pointer.
export function Tilt({ children, className = '', max = 5 }) {
  const ref = useRef(null)
  const move = (e) => {
    if (e.pointerType !== 'mouse' || reducedMotion()) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.transform = `perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg)`
  }
  return <div ref={ref} onPointerMove={move} onPointerLeave={() => { ref.current.style.transform = '' }} className={`h-full transition-transform duration-300 ease-out-soft ${className}`}>{children}</div>
}

export function Tooltip({ label, children, side = 'bottom' }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!show) return
    const hide = (e) => { if (e.key === 'Escape') setShow(false) }
    document.addEventListener('keydown', hide)
    return () => document.removeEventListener('keydown', hide)
  }, [show])
  return (
    <span className="relative inline-flex" onPointerEnter={(e) => { if (e.pointerType === 'mouse') setShow(true) }} onPointerLeave={() => setShow(false)} onFocus={(e) => { if (e.target.matches(':focus-visible')) setShow(true) }} onBlur={() => setShow(false)} onClick={() => setShow(false)}>
      {children}
      {show && <span aria-hidden="true" className={`pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-control bg-navy px-3 py-1.5 text-sm font-medium whitespace-nowrap text-white ${side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'}`}>{label}</span>}
    </span>
  )
}

// All panels stay in the HTML, so search engines and find-in-page see every tab.
// An item with an `anchor` can be linked to: the matching tab opens by itself.
export function Tabs({ label, items, vertical = false, dark = false, onChange }) {
  const id = useId()
  const [active, setActive] = useState(0)
  const { hash } = useLocation()
  useEffect(() => {
    const i = items.findIndex((t) => t.anchor && `#${t.anchor}` === hash)
    if (i >= 0) setActive(i)
    // Only a new address may switch the tab, not a re-render of the parent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])
  const list = useRef(null)
  const [bar, setBar] = useState(null)
  useLayoutEffect(() => {
    const place = () => {
      const t = list.current.children[active]
      setBar(vertical ? { top: t.offsetTop, height: t.offsetHeight } : { left: t.offsetLeft, width: t.offsetWidth })
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(list.current)
    return () => ro.disconnect()
  }, [active, vertical])
  const choose = (i, focus) => {
    setActive(i)
    onChange?.(i)
    if (focus) list.current.children[i].focus()
  }
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    const next = step ? (active + step + items.length) % items.length : { Home: 0, End: items.length - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    choose(next, true)
  }
  const on = dark ? 'text-white' : 'text-navy', off = dark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-blue'
  return (
    <div className={vertical ? 'grid gap-8 md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] md:gap-16' : ''}>
      <div className={`relative ${vertical ? 'self-start' : 'snap-row justify-start'}`}>
        <div ref={list} role="tablist" aria-label={label} aria-orientation={vertical ? 'vertical' : 'horizontal'} onKeyDown={onKey} className={`relative flex ${vertical ? 'flex-col' : ''}`}>
          {items.map((t, i) => (
            <button key={t.label} type="button" role="tab" id={t.anchor ?? `${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => choose(i)} className={`min-h-12 font-semibold transition-colors ${vertical ? 'border-l-2 py-3 pl-5 text-left' : 'border-b-2 px-4 py-3 whitespace-nowrap first:pl-0'} ${dark ? 'border-white/20' : 'border-line'} ${i === active ? on : off}`}>{t.label}</button>
          ))}
        </div>
        {bar && <span aria-hidden="true" style={bar} className={`pointer-events-none absolute transition-all duration-300 ease-out-soft ${dark ? 'bg-cyan' : 'bg-electric'} ${vertical ? 'left-0 w-0.5' : 'bottom-0 h-0.5'}`} />}
      </div>
      <div className={vertical ? '' : 'mt-8'}>
        {items.map((t, i) => <div key={t.label} role="tabpanel" id={`${id}p${i}`} aria-labelledby={t.anchor ?? `${id}t${i}`} tabIndex={0} hidden={i !== active} className="drop">{t.content}</div>)}
      </div>
    </div>
  )
}

export function ExpandableCard({ title, id, children, open }) {
  const ref = useRef(null)
  const { hash } = useLocation()
  useEffect(() => { if (id && hash === `#${id}`) ref.current.open = true }, [hash, id])
  return (
    <details ref={ref} id={id} open={open} className="group scroll-mt-28 rounded-card bg-white ring-1 ring-line transition-shadow duration-300 hover:shadow-raised open:ring-electric/40">
      <summary className="flex items-center justify-between gap-4 p-6">
        <h3 className="sub">{title}</h3>
        <Plus aria-hidden="true" className="size-5 shrink-0 text-electric transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <div className="px-6 pb-6 text-slate-700">{children}</div>
    </details>
  )
}

// Sideways list on native scrolling, so touch, trackpad and keyboard all work.
export function Carousel({ label, children, itemWidth = 'min(20rem, 82vw)', header }) {
  const ref = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  useEffect(() => {
    const el = ref.current
    const update = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  const go = (dir) => ref.current.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: scrollBehavior() })
  const btn = 'inline-flex size-12 items-center justify-center rounded-full bg-white text-navy ring-1 ring-line transition-colors hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-40'
  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        <div>{header}</div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edge.start} aria-label={`${label}: previous`}><ArrowLeft aria-hidden="true" className="size-5" /></button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edge.end} aria-label={`${label}: next`}><ArrowRight aria-hidden="true" className="size-5" /></button>
        </div>
      </div>
      <ul ref={ref} tabIndex={0} aria-label={label} className="snap-row mt-10 gap-5 rounded-card py-2" style={{ gridAutoColumns: itemWidth }}>{children}</ul>
    </div>
  )
}

// Counts up once when seen. The real figure is in the HTML from the start.
export function Counter({ value }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (reducedMotion() || el.getBoundingClientRect().top < innerHeight) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const k = Math.min((t - t0) / 900, 1)
        el.textContent = Math.round(value * (1 - (1 - k) ** 3))
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = value }
  }, [value])
  return <span ref={ref}>{value}</span>
}

// Reading progress and the back-to-top button share one passive scroll listener.
export function ScrollTools() {
  const bar = useRef(null)
  const [far, setFar] = useState(false)
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      bar.current.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`
      setFar(scrollY > innerHeight * 1.5)
    }
    const onScroll = () => { raf ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])
  const toTop = () => {
    scrollTo({ top: 0, behavior: scrollBehavior() })
    document.getElementById('main').focus({ preventScroll: true })
  }
  return (
    <>
      <div aria-hidden="true" className="no-print pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]"><div ref={bar} className="h-full origin-left scale-x-0 bg-electric" /></div>
      <button type="button" onClick={toTop} hidden={!far} aria-label="Back to top" className="drop no-print fixed right-4 bottom-20 z-30 inline-flex size-12 items-center justify-center rounded-full bg-white text-navy shadow-raised ring-1 ring-line transition-colors hover:bg-navy hover:text-white lg:right-6 lg:bottom-6"><ArrowUp aria-hidden="true" className="size-5" /></button>
    </>
  )
}

export function Toaster() {
  const [msg, setMsg] = useState(null)
  useEffect(() => {
    let timer
    const off = onToast((text) => { clearTimeout(timer); setMsg(text); timer = setTimeout(() => setMsg(null), 4000) })
    return () => { off(); clearTimeout(timer) }
  }, [])
  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-(--z-toast) flex justify-center px-4">
      {msg && <p className="drop rounded-control bg-navy px-5 py-3 font-medium text-white shadow-overlay">{msg}</p>}
    </div>
  )
}

// Phone and tablet action bar. Appears after the hero and leaves before the form it points to.
export function StickyCTA({ target, children }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (finePointer()) return
    const form = document.getElementById(target)
    let past = false, atForm = false
    const sync = () => setShow(past && !atForm)
    const onScroll = () => { past = scrollY > innerHeight * 0.9; sync() }
    const io = new IntersectionObserver(([e]) => { atForm = e.isIntersecting || e.boundingClientRect.top < 0; sync() })
    io.observe(form)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', onScroll) }
  }, [target])
  return <div hidden={!show} className="drop no-print fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-white/90 p-3 backdrop-blur lg:hidden">{children}</div>
}
