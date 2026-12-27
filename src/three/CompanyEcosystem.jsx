import { useMemo, useRef } from 'react'
import { brands } from '../data/brands.js'
import { B, Ball, C, Cyl, useTick } from './kit.jsx'
import FloatingBrandObject from './FloatingBrandObject.jsx'
import Monogram from './Monogram.jsx'

export const RADIUS = 3.55
const STEP = (Math.PI * 2) / brands.length
const angleOf = (i) => Math.PI / 2 - i * STEP

function Spoke({ angle, active, color }) {
  const dots = useRef([])
  const from = 1.05, to = RADIUS - 0.95
  useTick((t) => dots.current.forEach((d, i) => { if (d) d.position.x = from + ((t * 0.35 + i / 3) % 1) * (to - from) }))
  return (
    <group rotation={[0, -angle, 0]}>
      <B s={[to - from, 0.03, active ? 0.07 : 0.035]} r={0.012} position={[(from + to) / 2, 0.02, 0]} c={active ? color : '#c4d0df'} />
      {active && [0, 1, 2].map((i) => <group key={i} ref={(el) => { dots.current[i] = el }} position={[from, 0.07, 0]}><Ball r={0.055} c={C.blue} /></group>)}
    </group>
  )
}

export default function CompanyEcosystem({ active, onSelect }) {
  const ring = useRef(), mark = useRef()
  const ringAngle = useRef(0)
  const index = brands.findIndex((b) => b.slug === active)
  const spots = useMemo(() => brands.map((b, i) => [Math.cos(angleOf(i)) * RADIUS, 0, Math.sin(angleOf(i)) * RADIUS]), [])
  useTick((t, dt, still) => {
    // Turn the short way round until the chosen brand is at the front.
    const target = -index * STEP
    const diff = Math.atan2(Math.sin(target - ringAngle.current), Math.cos(target - ringAngle.current))
    ringAngle.current += diff * (still ? 1 : 1 - Math.exp(-3.2 * dt))
    ring.current.rotation.y = ringAngle.current
    mark.current.rotation.y = Math.sin(t * 0.4) * 0.22
    mark.current.position.y = 1.32 + Math.sin(t * 0.8) * 0.04
  })
  return (
    <group>
      <Cyl a={[1.02, 1.08, 0.2]} seg={72} position={[0, 0.1, 0]} c={C.navy} />
      <Cyl a={[0.8, 0.86, 0.14]} seg={72} position={[0, 0.27, 0]} c={C.white} />
      <group ref={mark} position={[0, 1.32, 0]}><Monogram scale={1.45} /></group>
      <group ref={ring}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow><ringGeometry args={[RADIUS - 0.03, RADIUS + 0.03, 128]} /><meshStandardMaterial color="#c4d0df" /></mesh>
        {brands.map((b, i) => <Spoke key={b.slug} angle={angleOf(i)} active={b.slug === active} color={b.accent} />)}
        {brands.map((b, i) => <FloatingBrandObject key={b.slug} brand={b} position={spots[i]} active={b.slug === active} onSelect={onSelect} ringAngle={ringAngle} />)}
      </group>
    </group>
  )
}
