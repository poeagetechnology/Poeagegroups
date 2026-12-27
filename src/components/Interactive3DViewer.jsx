import { useState } from 'react'
import SceneSlot from './SceneSlot.jsx'

// A 3D model with labelled points. The buttons and text also work with the still image,
// so nothing here depends on WebGL.
export default function Interactive3DViewer({ scene, alt, hotspots, dark, sizes, className = '' }) {
  const [spot, setSpot] = useState(null)
  const choose = (i) => setSpot((now) => (now === i ? null : i))
  return (
    <div className={className}>
      <SceneSlot scene={scene} alt={alt} sizes={sizes} priority hotspots={hotspots} hotspot={spot} onHotspot={choose} button="left-0 top-0" />
      <div role="group" aria-label="Explore the model" className="flex flex-wrap justify-center gap-2">
        {hotspots.map((h, i) => (
          <button key={h.label} type="button" aria-pressed={spot === i} onClick={() => choose(i)} className={`min-h-11 rounded-full px-4 font-medium transition-colors ${spot === i ? (dark ? 'bg-cyan text-navy' : 'bg-navy text-white') : dark ? 'text-white ring-1 ring-white/35 hover:ring-white' : 'bg-white/70 text-navy ring-1 ring-slate-300 hover:ring-navy'}`}>{h.label}</button>
        ))}
      </div>
      <div aria-live="polite" className={`mx-auto mt-4 min-h-20 max-w-lg text-center ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
        {hotspots.map((h, i) => <p key={h.label} hidden={spot !== i} className="drop">{h.text}</p>)}
        {spot === null && <p>Choose a part of the model to see the work it stands for.</p>}
      </div>
    </div>
  )
}
