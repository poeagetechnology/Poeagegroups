import { Link } from 'react-router'
import { brandBySlug } from '../data/brands.js'
import { story } from '../data/story.js'
import { useActiveStep } from '../hooks/useActiveStep.js'
import Poster from './Poster.jsx'

// The picture stays in view while the text scrolls past at the reader's own pace.
export default function StickyStory() {
  const [ref, active] = useActiveStep()
  return (
    <section className="on-dark section bg-abyss text-slate-300" aria-labelledby="story-title">
      <div className="wrap">
        <h2 id="story-title" className="title max-w-3xl">One new factory, eight brands at work</h2>
        <p className="mt-5 max-w-2xl text-lg">Imagine a small garment unit opening near Erode. Here is where each brand would come in. It is an illustration, and any one of these can be hired alone.</p>
        <div className="mt-14 lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-28 flex h-[calc(100svh-9rem)] max-h-[42rem] flex-col justify-center">
              <div className="relative aspect-[4/3]">
                <div aria-hidden="true" className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgb(6_182_212/0.28),transparent)]" />
                {story.map((s, i) => (
                  <div key={s.brand} aria-hidden="true" className={`absolute inset-0 transition duration-700 ease-out-soft ${i === active ? '' : i < active ? '-translate-y-6 scale-95 opacity-0' : 'translate-y-6 scale-95 opacity-0'}`}><Poster id={s.brand} sizes="640px" /></div>
                ))}
              </div>
              <div aria-hidden="true" className="mt-8 flex gap-1.5">{story.map((s, i) => <span key={s.brand} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? 'bg-cyan' : 'bg-white/15'}`} />)}</div>
            </div>
          </div>
          <ol ref={ref}>
            {story.map((s, i) => {
              const b = brandBySlug[s.brand]
              return (
                <li key={s.brand} data-step className={`flex flex-col justify-center border-t border-white/15 py-8 transition-opacity duration-500 lg:min-h-[52svh] lg:border-0 lg:py-0 ${i === active ? '' : 'lg:opacity-75'}`}>
                  <div className="mb-5 w-40 lg:hidden"><Poster id={s.brand} sizes="160px" /></div>
                  <h3 className="heading">{s.title}</h3>
                  <p className="mt-4 max-w-md text-lg text-slate-300">{s.text}</p>
                  <p className="mt-5"><Link to={b.path} className="font-semibold text-cyan"><span className="rule pb-0.5">{b.name}</span></Link></p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
