import { Fragment } from 'react'
import { Link } from 'react-router'
import { slugify } from '../lib/text.js'

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g

export const headingId = slugify

export function Inline({ text }) {
  const out = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(last, m.index))
    out.push(m[2].startsWith('/')
      ? <Link key={m.index} to={m[2]} className="link">{m[1]}</Link>
      : <a key={m.index} href={m[2]} className="link" rel="noopener">{m[1]}</a>)
    last = m.index + m[0].length
  }
  out.push(text.slice(last))
  return out.map((n, i) => <Fragment key={i}>{n}</Fragment>)
}

export default function RichText({ blocks }) {
  return (
    <div className="space-y-5 text-[1.09rem] leading-[1.75] text-slate-800">
      {blocks.map((b, i) => {
        if (typeof b === 'string') return <p key={i}><Inline text={b} /></p>
        if (b.h) return <h2 key={i} id={headingId(b.h)} data-toc className="pt-7 text-[1.65rem] leading-tight font-bold tracking-[-0.025em]">{b.h}</h2>
        if (b.ul) return <ul key={i} className="list-disc space-y-2 pl-6 marker:text-blue">{b.ul.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>
        if (b.ol) return <ol key={i} className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-blue">{b.ol.map((t) => <li key={t}><Inline text={t} /></li>)}</ol>
        if (b.note) return <p key={i} className="rounded-lg bg-slate-200/60 px-5 py-4 text-base">{b.note}</p>
        return (
          <div key={i} className="overflow-x-auto" tabIndex={0} role="region" aria-label={`Table: ${b.table.head.join(', ')}`}>
            <table className="w-full min-w-md border-collapse text-left text-base">
              <thead><tr>{b.table.head.map((c) => <th key={c} scope="col" className="border-b-2 border-navy py-3 pr-5 font-semibold text-navy">{c}</th>)}</tr></thead>
              <tbody>{b.table.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j} className={`border-b border-line py-3 pr-5 align-top ${j === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        )
      })}
    </div>
  )
}
