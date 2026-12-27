import { useEffect, useRef, useState } from 'react'
import { Vector3 } from 'three'
import { useFrame } from '@react-three/fiber'
import { Billboard, PresentationControls, useCursor } from '@react-three/drei'
import { models } from './models/index.js'
import { brandBySlug } from '../data/brands.js'
import { C, Cyl, useTick } from './kit.jsx'
import { Studio } from './Studio.jsx'

export const camera = { position: [0, 2.35, 6.4], fov: 27, target: [0, 0.98, 0] }

// Taller models are reduced so they stay inside the frame.
const SCALE = { builders: 1.02, nexus: 1.2, hub: 1.2, 'it-solutions': 1.16 }

function Hotspot({ at, active, focus, onSelect }) {
  const root = useRef(), ring = useRef()
  const world = useRef(new Vector3())
  const [hover, setHover] = useState(false)
  useCursor(hover)
  useEffect(() => {
    if (!active) return
    const point = world.current
    focus.current = point
    return () => { if (focus.current === point) focus.current = null }
  }, [active, focus])
  useFrame(({ clock }) => {
    root.current.getWorldPosition(world.current)
    ring.current.scale.setScalar(active ? 1.35 : 1 + ((clock.elapsedTime * 0.6) % 1) * 0.7)
    ring.current.material.opacity = active ? 1 : 1 - ((clock.elapsedTime * 0.6) % 1)
  })
  return (
    <group ref={root} position={at}>
      <Billboard>
        <mesh renderOrder={9} onClick={(e) => { e.stopPropagation(); onSelect() }} onPointerOver={(e) => { e.stopPropagation(); setHover(true) }} onPointerOut={() => setHover(false)}><circleGeometry args={[0.09, 24]} /><meshBasicMaterial transparent opacity={0} depthTest={false} depthWrite={false} /></mesh>
        <mesh renderOrder={10}><circleGeometry args={[0.032, 24]} /><meshBasicMaterial color={active || hover ? '#06b6d4' : '#ffffff'} depthTest={false} toneMapped={false} transparent /></mesh>
        <mesh ref={ring} renderOrder={10}><ringGeometry args={[0.042, 0.054, 32]} /><meshBasicMaterial color="#2563eb" depthTest={false} toneMapped={false} transparent /></mesh>
      </Billboard>
    </group>
  )
}

export default function BrandScene({ slug, hotspots, hotspot, onHotspot, focus }) {
  const Model = models[slug]
  const brand = brandBySlug[slug]
  const turn = useRef()
  useTick((t, dt, still) => {
    const target = hotspot != null ? -0.1 : -0.22 + Math.sin((t - 1.2) * 0.35) * 0.22
    turn.current.rotation.y += (target - turn.current.rotation.y) * (still ? 1 : 1 - Math.exp(-4 * dt))
  })
  return (
    <Studio shadow={2.6}>
      <PresentationControls snap speed={1.4} polar={[-0.12, 0.18]} azimuth={[-1.1, 1.1]}>
        <group ref={turn} rotation={[0, -0.22, 0]}>
          <Cyl a={[1.42, 1.47, 0.13]} seg={96} position={[0, 0.065, 0]} />
          <Cyl a={[1.34, 1.34, 0.02]} seg={96} position={[0, 0.135, 0]} c={brand.accent} />
          <Cyl a={[1.29, 1.29, 0.022]} seg={96} position={[0, 0.138, 0]} c={C.white} />
          <group position={[0, 0.15, 0]} scale={SCALE[slug] ?? 1.28}><Model accent={brand.accent} />{hotspots?.map((h, i) => <Hotspot key={h.label} at={h.at} active={hotspot === i} focus={focus} onSelect={() => onHotspot(i)} />)}</group>
        </group>
      </PresentationControls>
    </Studio>
  )
}
