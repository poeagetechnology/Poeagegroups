// Development-only page used by scripts/render-assets.js. Never part of the build.
import '../../src/styles.css'
import { createRoot } from 'react-dom/client'
import SceneCanvas from '../../src/three/SceneCanvas.jsx'
import { brandBySlug } from '../../src/data/brands.js'
import { group } from '../../src/config/site.js'

const q = new URLSearchParams(location.search)
const og = q.get('og')
const scene = q.get('scene')
document.documentElement.style.background = document.body.style.background = 'transparent'

function Og({ id }) {
  const brand = id === 'innovation' ? { name: 'Innovation', category: 'Robotics, artificial intelligence and products, with the stage of each', accent: '#2563EB' } : brandBySlug[id]
  return (
    <div style={{ width: 1200, height: 630, position: 'relative', overflow: 'hidden', background: brand ? `color-mix(in srgb, ${brand.accent} 11%, #f8fafc)` : '#f8fafc' }}>
      <img src={`/3d/${brand ? id : 'ecosystem'}-1200.webp`} style={{ position: 'absolute', right: brand ? -60 : -30, top: brand ? 45 : 40, width: brand ? 720 : 740 }} onLoad={() => { window.__ready = true }} />
      <div style={{ position: 'absolute', left: 64, top: 56, display: 'flex', alignItems: 'center', gap: 16 }}><img src="/mark.svg" width="56" /><span style={{ font: '700 32px "Manrope Variable"', letterSpacing: '-0.02em', color: '#0b1220' }}>Poeage Group</span></div>
      <div style={{ position: 'absolute', left: 64, bottom: 60, width: brand ? 560 : 500 }}>
        <h1 style={{ font: `700 ${brand ? 66 : 62}px/1.05 "Manrope Variable"`, letterSpacing: '-0.04em' }}>{brand ? brand.name : 'One Vision. Eight Brands. Infinite Possibilities.'}</h1>
        <p style={{ fontSize: 27, lineHeight: 1.35, marginTop: 20, color: '#334155' }}>{brand ? brand.category : group.statement}</p>
      </div>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  og ? <Og id={og} /> : <div style={{ width: 1200, height: 900 }}><SceneCanvas scene={scene} still onReady={() => setTimeout(() => { window.__ready = true }, 150)} /></div>,
)
