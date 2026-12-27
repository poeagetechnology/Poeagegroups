import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Box } from 'lucide-react'
import Poster from './Poster.jsx'

const SceneCanvas = lazy(() => import('../three/SceneCanvas.jsx'))

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch { return false }
}

// auto: load by itself once the page is quiet. ask: show a button. off: poster only.
// Creating a WebGL context is slow, so hasWebGL() runs only when a scene is about to start.
function decideMode() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.WebGL2RenderingContext) return 'off'
  const saveData = navigator.connection?.saveData
  const small = matchMedia('(max-width: 1023px)').matches
  const weak = (navigator.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency ?? 8) < 4
  return saveData || small || weak ? 'ask' : 'auto'
}

const ACTIVITY = ['pointermove', 'pointerdown', 'keydown', 'scroll']
const QUIET_MS = 4000

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onFail?.() }
  render() { return this.state.failed ? null : this.props.children }
}

export default function SceneSlot({ scene, alt, sizes, priority, active, onSelect, onModeChange, fallbackPoster, hotspots, hotspot, onHotspot, className = '', button = 'right-2 bottom-2' }) {
  const ref = useRef(null)
  const [mode, setMode] = useState('off')
  const [on, setOn] = useState(false)
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = ref.current
    const next = decideMode()
    let idle
    let timer
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    const stopWaiting = () => {
      clearTimeout(timer)
      ACTIVITY.forEach((type) => window.removeEventListener(type, start))
    }
    const begin = () => {
      const ok = hasWebGL()
      setMode(ok ? 'auto' : 'off')
      setOn(ok)
    }
    function start() {
      stopWaiting()
      idle = window.requestIdleCallback ? requestIdleCallback(begin, { timeout: 1500 }) : setTimeout(begin, 200)
    }
    // The poster is the scene's first frame, so waiting for the visitor or a quiet page costs nothing visible.
    const afterLoad = () => {
      if (next !== 'auto') return setMode(next)
      timer = setTimeout(start, QUIET_MS)
      ACTIVITY.forEach((type) => window.addEventListener(type, start, { once: true, passive: true }))
    }
    if (document.readyState === 'complete') afterLoad()
    else window.addEventListener('load', afterLoad, { once: true })
    return () => {
      io.disconnect()
      stopWaiting()
      window.removeEventListener('load', afterLoad)
      if (window.cancelIdleCallback) cancelIdleCallback(idle)
      else clearTimeout(idle)
    }
  }, [])

  useEffect(() => { onModeChange?.(on && ready) }, [on, ready, onModeChange])

  const poster = !ready && fallbackPoster ? fallbackPoster : scene
  return (
    <div ref={ref} className={`relative aspect-[4/3] w-full ${className}`}>
      <div className={`transition-opacity duration-500 ${ready ? 'opacity-0' : ''}`}>
        <Poster id={poster} alt={alt} sizes={sizes} priority={priority} />
      </div>
      {on && (visible || ready) && (
        <SceneBoundary onFail={() => { setOn(false); setReady(false); setMode('off') }}>
          <Suspense fallback={null}>
            <div className={`scene-live absolute inset-0 ${ready ? '' : 'opacity-0'}`} data-close={hotspots ? hotspot != null : undefined} aria-hidden="true">
              <SceneCanvas scene={scene} active={active} onSelect={onSelect} hotspots={hotspots} hotspot={hotspot} onHotspot={onHotspot} running={visible} onReady={() => setReady(true)} />
            </div>
          </Suspense>
        </SceneBoundary>
      )}
      {mode === 'ask' && !on && (
        <button type="button" onClick={() => (hasWebGL() ? setOn(true) : setMode('off'))} className={`no-print absolute ${button} inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-navy shadow-sm ring-1 ring-line`}>
          <Box aria-hidden="true" className="size-4" /> View in 3D
        </button>
      )}
    </div>
  )
}
