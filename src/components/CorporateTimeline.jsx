import Reveal from './Reveal.jsx'

export default function CorporateTimeline({ items }) {
  return (
    <ol className="grid gap-10 md:grid-cols-4 md:gap-0">
      {items.map((m, i) => (
        <Reveal as="li" key={m.year} delay={i * 0.08} className="relative border-l-2 border-line pl-6 md:border-t-2 md:border-l-0 md:pt-8 md:pr-8 md:pl-0">
          <span aria-hidden="true" className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-blue md:-top-[7px] md:left-0" />
          <p className="font-display text-3xl font-bold tracking-tight text-blue">{m.year}</p>
          <h3 className="sub mt-2">{m.title}</h3>
          <p className="mt-2 text-slate-700">{m.text}</p>
        </Reveal>
      ))}
    </ol>
  )
}
