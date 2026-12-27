import { useRef } from 'react'
import { B, C, Cyl, useTick } from '../kit.jsx'

function Parcel({ s, c = '#dcae77', tape = C.white, ...rest }) {
  return <group {...rest}><B s={s} c={c} r={0.018} m={{ rough: 0.75 }} /><B s={[s[0] * 0.18, s[1] * 1.012, s[2] * 1.012]} c={tape} r={0.004} /></group>
}
export function Bag({ c, ...rest }) {
  return (
    <group {...rest}>
      <B s={[0.32, 0.36, 0.16]} c={c} r={0.02} />
      {[-0.055, 0.055].map((z) => <mesh key={z} position={[0, 0.18, z]} castShadow><torusGeometry args={[0.08, 0.011, 8, 24, Math.PI]} /><meshStandardMaterial color={C.navy} /></mesh>)}
    </group>
  )
}
export function Shop({ accent, ...rest }) {
  return (
    <group {...rest}>
      <B s={[0.92, 0.66, 0.5]} position={[0, 0.33, 0]} r={0.02} />
      <B s={[0.98, 0.07, 0.56]} position={[0, 0.69, 0]} c={C.navy} />
      <B s={[0.24, 0.46, 0.03]} position={[-0.27, 0.25, 0.25]} c={C.blue} m={{ rough: 0.15, metal: 0.3 }} />
      <B s={[0.44, 0.3, 0.03]} position={[0.17, 0.29, 0.25]} c="#a9d8ee" m={{ rough: 0.12, metal: 0.25 }} />
      {[0.04, 0.17, 0.3].map((x, i) => <B key={x} s={[0.09, 0.12 + i * 0.03, 0.05]} position={[x, 0.22 + i * 0.015, 0.29]} c={i % 2 ? accent : C.navy} />)}
      {Array.from({ length: 7 }, (_, i) => <B key={i} s={[0.138, 0.025, 0.3]} position={[-0.42 + i * 0.14, 0.555, 0.36]} rotation={[0.5, 0, 0]} c={i % 2 ? C.white : accent} r={0.008} />)}
    </group>
  )
}

export default function Hub({ accent }) {
  const items = useRef([])
  useTick((t) => items.current.forEach((g, i) => {
    if (!g) return
    g.position.y = g.userData.y + Math.sin(t * 0.9 + i * 1.4) * 0.04
    g.rotation.y = g.userData.r + Math.sin(t * 0.5 + i) * 0.18
  }))
  const float = (i, x, y, z, r) => ({ ref: (el) => { items.current[i] = el }, position: [x, y, z], userData: { y, r } })
  return (
    <group>
      <Cyl a={[0.8, 0.82, 0.04]} c={C.pale} position={[0, 0.02, 0]} seg={64} />
      <Shop accent={accent} position={[0, 0.04, -0.08]} />
      <group {...float(0, -0.42, 1.08, 0.08, 0.4)}><Parcel s={[0.28, 0.24, 0.26]} /></group>
      <group {...float(1, 0.1, 1.28, 0, -0.3)}><Bag c={accent} /></group>
      <group {...float(2, 0.55, 1.02, 0.02, 0.2)}><Parcel s={[0.22, 0.2, 0.22]} c={C.blue} /></group>
      <Parcel s={[0.24, 0.2, 0.22]} position={[0.52, 0.14, 0.4]} rotation={[0, -0.35, 0]} />
      <Parcel s={[0.17, 0.15, 0.16]} position={[-0.52, 0.115, 0.42]} rotation={[0, 0.5, 0]} c={C.blue} />
    </group>
  )
}
