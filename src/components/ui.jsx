import { Link } from 'react-router'
import { ArrowRight, ChevronRight, Plus } from 'lucide-react'
import { track } from '../lib/analytics.js'
import { group } from '../config/site.js'

const styles = {
  primary: 'bg-blue text-white hover:bg-electric hover:shadow-raised',
  outline: 'border border-slate-400 text-navy hover:border-electric hover:bg-white',
  ghost: 'border border-white/40 text-white hover:border-white hover:bg-white/10',
  light: 'bg-white text-navy hover:bg-cyan',
}

export function Button({ to, variant = 'primary', className = '', arrow, children: label, ...rest }) {
  const children = arrow ? <>{label}<ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></> : label
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-control px-6 py-3 font-semibold transition duration-200 active:scale-[0.98] ${styles[variant]} ${className}`
  if (!to) return <button className={cls} {...rest}>{children}</button>
  if (to.startsWith('#')) return <a href={to} className={cls} {...rest}>{children}</a>
  return <Link to={to} className={cls} {...rest}>{children}</Link>
}

export function ArrowLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2 font-semibold text-blue ${className}`}>
      <span className="underline decoration-blue/30 underline-offset-4 transition-colors group-hover:decoration-blue">{children}</span>
      <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  )
}

export function Breadcrumbs({ items, dark }) {
  const a = dark ? 'hover:text-white hover:underline' : 'hover:text-blue hover:underline'
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
        <li><Link to="/" className={a}>Home</Link></li>
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-1.5">
            <ChevronRight aria-hidden="true" className="size-3.5" />
            {i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <Link to={it.path} className={a}>{it.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHeader({ crumbs, title, children, aside }) {
  return (
    <header className="wrap pt-6 pb-14 md:pt-10 md:pb-20">
      <Breadcrumbs items={crumbs} />
      <div className={`mt-10 grid items-center gap-10 md:mt-14 ${aside ? 'lg:grid-cols-[1.1fr_1fr]' : ''}`}>
        <div>
          <h1 className="title max-w-4xl">{title}</h1>
          <div className="lead mt-6 max-w-2xl space-y-4">{children}</div>
        </div>
        {aside}
      </div>
    </header>
  )
}

export function Faq({ items }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex items-start justify-between gap-6 py-5">
            <h3 className="sub transition-colors group-hover:text-blue">{f.q}</h3>
            <Plus aria-hidden="true" className="mt-1 size-5 shrink-0 text-blue transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <div className="max-w-2xl pb-6 text-slate-700">
            <p>{f.a}</p>
            {f.link && <ArrowLink to={f.link.to} className="mt-3">{f.link.label}</ArrowLink>}
          </div>
        </details>
      ))}
    </div>
  )
}

export function Phone({ className = 'link', place }) {
  return <a href={`tel:${group.phoneHref}`} className={className} onClick={() => track('contact_click', { method: 'phone', place })}>{group.phone}</a>
}

export function Email({ className = 'link', place }) {
  return <a href={`mailto:${group.email}`} className={className} onClick={() => track('contact_click', { method: 'email', place })}>{group.email}</a>
}

export const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
