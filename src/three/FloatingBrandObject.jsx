import { useRef, useState } from 'react'
import { MathUtils } from 'three'
import { useCursor } from '@react-three/drei'
import { models } from './models/index.js'
import { C, Cyl, useTick } from './kit.jsx'

// One brand model on its plinth. Rises, grows and turns gently while selected.
export default function FloatingBrandObject({ brand, active, onSelect, position, ringAngle }) {
  const Model = models[brand.slug]
  const lift = useRef(), face = useRef()
  const [hover, setHover] = useState(false)
  useCursor(hover)
  useTick((t, dt, still) => {
    const k = still ? 1 : 1 - Math.exp(-6 * dt)
    const s = active ? 1.2 : hover ? 0.92 : 0.84
    lift.current.scale.setScalar(MathUtils.lerp(lift.current.scale.x, s, k))
    lift.current.position.y = MathUtils.lerp(lift.current.position.y, active ? 0.3 + Math.sin(t * 1.3) * 0.03 : 0.14, k)
    face.current.rotation.y = -ringAngle.current + (active ? Math.sin(t * 0.55) * 0.3 : 0)
  })
  return (
    <group
      position={position}
      onClick={(e) => { e.stopPropagation(); onSelect?.(brand.slug) }}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true) }}
      onPointerOut={() => setHover(false)}
    >
      <Cyl a={[0.86, 0.9, 0.12]} seg={64} position={[0, 0.06, 0]} c={C.white} />
      <Cyl a={[0.79, 0.79, 0.02]} seg={64} position={[0, 0.125, 0]} c={active ? brand.accent : '#e4ebf4'} />
      <group ref={lift} position={[0, 0.14, 0]} scale={0.84}><group ref={face}><Model accent={brand.accent} /></group></group>
    </group>
  )
}
