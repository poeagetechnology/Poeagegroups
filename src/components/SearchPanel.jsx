import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Clock, CornerDownLeft, Search, X } from 'lucide-react'
import { brands } from '../data/brands.js'
import { highlight, search } from '../lib/search-index.js'
import { track } from '../lib/analytics.js'
import { short } from '../lib/text.js'

const KEY = 'poeage-recent-searches'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? [] } catch { return [] } }
const save = (list) => { try { list.length ? localStorage.setItem(KEY, JSON.stringify(list)) : localStorage.removeItem(KEY) } catch { /* storage blocked: recent searches are simply not kept */ } }
const ideas = ['House construction', 'Contract staffing', 'Online store', 'Robotics', 'Lead management']

const Marked = ({ text, query }) => highlight(text, query).map((p, i) => (p.hit ? <mark key={i} className="rounded-sm bg-cyan/25 text-inherit">{p.s}</mark> : p.s))

export default function SearchPanel({ onClose }) {
  const id = useId()
  const navigate = useNavigate()
  const input = useRef(null), list = useRef(null)
  const [query, setQuery] = useState('')
  const [at, setAt] = useState(0)
  const [recent, setRecent] = useState(load)
  const results = useMemo(() => search(query), [query])
  const typed = query.trim().length > 0

  useEffect(() => input.current.focus(), [])
  useEffect(() => { list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }) }, [at])

  const change = (v) => { setQuery(v); setAt(0) }
  const remember = () => {
    const next = [query.trim(), ...recent.filter((r) => r.toLowerCase() !== query.trim().toLowerCase())].slice(0, 5)
    save(next)
    // People sometimes type an email address or phone number into a search box. Never pass those on.
    if (!/@|\d{5}/.test(query)) track('search', { search_term: query.trim().slice(0, 80), results: results.length })
    onClose()
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!results.length) return
      e.preventDefault()
      setAt((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length)
    } else if (e.key === 'Enter' && results[at]) {
      e.preventDefault()
      remember()
      navigate(results[at].url)
    }
  }
  const chip = 'inline-flex min-h-11 items-center gap-2 rounded-full bg-wash px-4 text-base font-medium text-navy transition-colors hover:bg-electric hover:text-white'
  return (
    <div className="flex max-h-[inherit] flex-col">
      <div className="flex items-center gap-3 border-b border-line px-5">
        <Search aria-hidden="true" className="size-5 shrink-0 text-electric" />
        <input ref={input} type="text" inputMode="search" enterKeyHint="go" role="combobox" aria-expanded={results.length > 0} aria-controls={`${id}l`} aria-activedescendant={results[at] ? `${id}r${at}` : undefined} aria-autocomplete="list" aria-label="Search this website" placeholder="Search brands, services, industries and articles" value={query} maxLength={100} onChange={(e) => change(e.target.value)} onKeyDown={onKey} className="min-w-0 flex-1 bg-transparent py-5 text-lg text-navy outline-none placeholder:text-muted" />
        <button type="button" onClick={onClose} aria-label="Close search" className="-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-slate-600 hover:bg-wash hover:text-navy"><X aria-hidden="true" className="size-5" /></button>
      </div>
      <p role="status" className="sr-only">{typed ? `${results.length} results` : ''}</p>
      <div className="overflow-y-auto p-3">
        {results.length > 0 && (
          <ul ref={list} id={`${id}l`} role="listbox" aria-label="Search results">
            {results.map((r, i) => (
              <li key={r.type + r.url + r.title} role="presentation" onPointerMove={() => setAt(i)}>
                <Link to={r.url} id={`${id}r${i}`} role="option" aria-selected={i === at} tabIndex={-1} onClick={remember} className={`grid gap-x-4 rounded-control px-4 py-3 sm:grid-cols-[6.5rem_1fr_auto] ${i === at ? 'bg-wash' : ''}`}>
                  <span className="text-sm leading-7 font-medium text-slate-600">{r.type}</span>
                  <span className="min-w-0"><span className="block font-semibold text-navy"><Marked text={r.title} query={query} /></span><span className="line-clamp-1 text-base text-slate-600"><Marked text={r.text} query={query} /></span></span>
                  <CornerDownLeft aria-hidden="true" className={`hidden size-4 self-center text-electric sm:block ${i === at ? '' : 'invisible'}`} />
                </Link>
              </li>
            ))}
          </ul>
        )}
        {typed && !results.length && (
          <div className="px-4 py-8">
            <p className="sub font-display text-navy">Nothing matches “{query.trim()}”</p>
            <p className="mt-2 text-slate-700">Try a shorter word, choose a brand below, or <Link to="/contact/" onClick={onClose} className="link">ask us directly</Link>.</p>
            <div className="mt-5 flex flex-wrap gap-2">{brands.map((b) => <Link key={b.slug} to={b.path} onClick={onClose} className={chip}>{short(b)}</Link>)}</div>
          </div>
        )}
        {!typed && (
          <div className="space-y-7 px-4 py-5">
            {recent.length > 0 && (
              <div>
                <div className="flex items-center justify-between"><p className="font-semibold text-navy">Recent searches</p><button type="button" className="link min-h-11 text-base" onClick={() => { save([]); setRecent([]); input.current.focus() }}>Clear</button></div>
                <div className="mt-2 flex flex-wrap gap-2">{recent.map((r) => <button key={r} type="button" className={chip} onClick={() => { change(r); input.current.focus() }}><Clock aria-hidden="true" className="size-4" />{r}</button>)}</div>
              </div>
            )}
            <div>
              <p className="font-semibold text-navy">Try one of these</p>
              <div className="mt-3 flex flex-wrap gap-2">{ideas.map((r) => <button key={r} type="button" className={chip} onClick={() => { change(r); input.current.focus() }}>{r}</button>)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
