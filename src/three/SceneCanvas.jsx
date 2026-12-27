import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { NeutralToneMapping, Vector3 } from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { StillContext } from './kit.jsx'
import GroupHeroScene, { camera as heroCam } from './GroupHeroScene.jsx'
import BrandScene, { camera as brandCam } from './BrandScene.jsx'

const Globe = lazy(() => import('./CorporateGlobe.jsx'))
const Industry = lazy(() => import('./Industry3DScene.jsx'))
const Innovation = lazy(() => import('./InnovationScene.jsx'))
const cameras = {
  ecosystem: heroCam,
  globe: { position: [0, 1.75, 6.4], fov: 27, target: [0, 1.3, 0] },
  industry: { position: [5.2, 4.7, 6.6], fov: 25, target: [0, 0.42, 0] },
  innovation: { position: [0, 3.1, 7.3], fov: 27, target: [0, 0.8, 0] },
}

// Eases the camera: small pointer parallax, a slow lift while the page scrolls, and a
// close-up when a hotspot is chosen. It reads the page scroll and never changes it.
function Rig({ cam, focus, scrollLift }) {
  const look = useRef(null)
  const pointer = useRef([0, 0])
  const [home, aim, tmp] = useMemo(() => [new Vector3(...cam.position), new Vector3(...cam.target), new Vector3()], [cam])
  useEffect(() => {
    const move = (e) => { if (e.pointerType === 'mouse') pointer.current = [(e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1] }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])
  useFrame(({ camera }, delta) => {
    look.current ??= aim.clone()
    const k = 1 - Math.exp(-3.4 * Math.min(delta, 0.05))
    const reach = home.length() * 0.045
    if (focus.current) tmp.copy(home).sub(aim).multiplyScalar(0.56).add(focus.current)
    else {
      const s = scrollLift ? Math.min(scrollY / innerHeight, 1) : 0
      tmp.copy(home)
      tmp.y += s * scrollLift
      tmp.z -= s * scrollLift * 0.55
    }
    tmp.x += pointer.current[0] * reach
    tmp.y -= pointer.current[1] * reach * 0.6
    camera.position.lerp(tmp, k)
    look.current.lerp(focus.current ?? aim, k)
    camera.lookAt(look.current)
  })
  return null
}

// Compiles shaders in the background before the first frame, so starting a scene does not freeze the page.
function Warm({ onWarm }) {
  const gl = useThree((s) => s.gl)
  const scene = useThree((s) => s.scene)
  const camera = useThree((s) => s.camera)
  useEffect(() => {
    let live = true
    const done = () => live && onWarm()
    gl.compileAsync(scene, camera).then(done, done)
    return () => { live = false }
  }, [gl, scene, camera, onWarm])
  return null
}

function Ready({ onReady }) {
  const n = useRef(0)
  useFrame(() => { if (++n.current === 4) onReady?.() })
  return null
}

export default function SceneCanvas({ scene, active = 'technology', onSelect, hotspots, hotspot, onHotspot, running = true, still = false, onReady }) {
  const cam = cameras[scene] ?? brandCam
  const setDpr = useRef(null)
  const focus = useRef(null)
  const [warm, setWarm] = useState(still)
  const [onWarm] = useState(() => () => setWarm(true))
  return (
    <StillContext.Provider value={still}>
      <Canvas
        shadows="percentage"
        dpr={still ? 1 : [1, 1.75]}
        frameloop={running && warm ? 'always' : 'never'}
        camera={{ position: cam.position, fov: cam.fov }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: NeutralToneMapping }}
        onCreated={(s) => { s.gl.debug.checkShaderErrors = import.meta.env.DEV; s.camera.lookAt(...cam.target); setDpr.current = s.setDpr }}
        style={{ touchAction: 'pan-y' }}
      >
        {!still && <PerformanceMonitor onDecline={() => setDpr.current?.(1)} />}
        <Suspense fallback={null}>
          {scene === 'ecosystem' ? <GroupHeroScene active={active} onSelect={onSelect} /> : scene === 'globe' ? <Globe /> : scene === 'industry' ? <Industry /> : scene === 'innovation' ? <Innovation /> : <BrandScene slug={scene} hotspots={hotspots} hotspot={hotspot} onHotspot={onHotspot} focus={focus} />}
          {!still && <Rig cam={cam} focus={focus} scrollLift={scene === 'ecosystem' ? 4.2 : 0} />}
          {!still && <Warm onWarm={onWarm} />}
          <Ready onReady={onReady} />
        </Suspense>
      </Canvas>
    </StillContext.Provider>
  )
}
