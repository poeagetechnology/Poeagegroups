import { useActiveStep } from '../hooks/useActiveStep.js'
import { scrollBehavior } from '../lib/motion.js'

// The large year follows the reader. The years are also buttons that jump to an entry.
export default function InteractiveTimeline({ items }) {
  const [ref, active] = useActiveStep()
  const go = (i) => ref.current.children[i].scrollIntoView({ block: 'center', behavior: scrollBehavior() })
  return (
    <div className="lg:grid lg:grid-cols-[1fr_1.2fr] lg:gap-20">
      <div className="hidden lg:block">
        <div className="sticky top-32">
          <p aria-hidden="true" className="font-display text-[clamp(7rem,14vw,12rem)] leading-none font-bold tracking-[-0.06em] text-blue tabular-nums">{items[active].year}</p>
          <div role="group" aria-label="Jump to a year" className="mt-8 flex gap-6">
            {items.map((m, i) => <button key={m.year} type="button" aria-current={i === active ? 'step' : undefined} onClick={() => go(i)} className={`min-h-11 border-b-2 px-1 font-semibold transition-colors ${i === active ? 'border-electric text-navy' : 'border-transparent text-slate-600 hover:text-blue'}`}>{m.year}</button>)}
          </div>
        </div>
      </div>
      <ol ref={ref}>
        {items.map((m, i) => (
          <li key={m.year} data-step className={`relative flex flex-col justify-center border-l-2 py-8 pl-8 transition duration-500 lg:min-h-72 lg:pl-12 ${i <= active ? 'border-electric' : 'border-line'}`}>
            <span aria-hidden="true" className={`absolute top-1/2 -left-[9px] size-4 -translate-y-1/2 rounded-full ring-4 ring-paper transition-colors duration-500 ${i <= active ? 'bg-electric' : 'bg-slate-300'}`} />
            <p className="font-display text-3xl font-bold tracking-tight text-blue lg:sr-only">{m.year}</p>
            <h3 className="heading mt-2">{m.title}</h3>
            <p className="lead mt-3 max-w-xl">{m.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
