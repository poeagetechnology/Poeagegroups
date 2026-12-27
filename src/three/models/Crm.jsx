import { useRef } from 'react'
import { B, Ball, C, useTick } from '../kit.jsx'

function ContactCard({ c }) {
  return (
    <group>
      <B s={[0.38, 0.17, 0.03]} r={0.03} />
      <Ball r={0.034} c={c} position={[-0.125, 0.018, 0.02]} scale={[1, 1, 0.4]} />
      <Ball r={0.052} c={c} position={[-0.125, -0.052, 0.018]} scale={[1, 0.5, 0.35]} />
      <B s={[0.17, 0.026, 0.01]} r={0.004} c={C.navy} position={[0.055, 0.028, 0.016]} />
      <B s={[0.12, 0.02, 0.01]} r={0.004} c={C.steel} position={[0.03, -0.024, 0.016]} />
    </group>
  )
}
const segs = [[0, 2.5], [2.62, 1.75], [4.49, 1.67]]

export default function Crm({ accent }) {
  const cards = useRef([]), donut = useRef()
  useTick((t) => {
    donut.current.rotation.z = Math.sin(t * 0.4) * 0.35
    cards.current.forEach((g, i) => { if (g) g.position.y = g.userData.y + Math.sin(t * 0.9 + i * 1.6) * 0.03 })
  })
  const colors = [accent, C.blue, C.cyan]
  const card = (i, x, y, z, r) => ({ ref: (el) => { cards.current[i] = el }, position: [x, y, z], rotation: [0, r, 0], userData: { y } })
  return (
    <group>
      <B s={[0.7, 0.05, 0.42]} c={C.navy} position={[0, 0.025, -0.06]} r={0.025} />
      <B s={[0.08, 0.3, 0.06]} c={C.steel} position={[0, 0.18, -0.12]} />
      <group position={[0, 0.76, -0.05]} rotation={[-0.08, 0, 0]}>
        <B s={[1.26, 0.86, 0.06]} c={C.navy} r={0.035} />
        <B s={[1.18, 0.78, 0.02]} r={0.01} c="#f8fbff" m={{ glow: 0.06 }} position={[0, 0, 0.026]} />
        <B s={[1.18, 0.09, 0.02]} r={0.006} c={C.blue} position={[0, 0.345, 0.032]} />
        <group position={[-0.33, 0.06, 0.055]} ref={donut}>
          {segs.map(([start, arc], i) => <mesh key={i} rotation={[0, 0, start]} castShadow><torusGeometry args={[0.145, 0.043, 12, 48, arc]} /><meshStandardMaterial color={colors[i]} roughness={0.4} /></mesh>)}
        </group>
        <B s={[0.36, 0.03, 0.01]} r={0.004} c={C.steel} position={[-0.33, -0.2, 0.038]} />
        <B s={[0.24, 0.03, 0.01]} r={0.004} c={C.pale} position={[-0.39, -0.27, 0.038]} />
        {[3, 2, 3, 1].map((n, col) => (
          <group key={col} position={[0.02 + col * 0.155, 0, 0]}>
            <B s={[0.135, 0.56, 0.01]} r={0.004} c="#e3ebf6" position={[0, -0.03, 0.036]} />
            {Array.from({ length: n }, (_, i) => <B key={i} s={[0.108, 0.11, 0.024]} r={0.01} c={col === 3 ? accent : i === 0 ? C.cyan : C.white} position={[0, 0.165 - i * 0.135, 0.048]} />)}
          </group>
        ))}
      </group>
      <group {...card(0, -0.66, 1.24, 0.24, 0.35)}><ContactCard c={accent} /></group>
      <group {...card(1, 0.68, 0.98, 0.3, -0.38)}><ContactCard c={C.blue} /></group>
      <group {...card(2, -0.6, 0.4, 0.42, 0.3)}><ContactCard c={C.cyan} /></group>
    </group>
  )
}
