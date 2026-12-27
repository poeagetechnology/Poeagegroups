import { useRef } from 'react'
import { B, Ball, C, Cyl, Rod, mat, useTick } from '../kit.jsx'

function Rack({ h, units, ...rest }) {
  const step = (h - 0.12) / units
  return (
    <group {...rest}>
      <B s={[0.4, h, 0.46]} position={[0, h / 2, 0]} c={C.navy} r={0.02} />
      {Array.from({ length: units }, (_, i) => (
        <group key={i} position={[0, 0.07 + step * (i + 0.5), 0.232]}>
          <B s={[0.34, step * 0.74, 0.02]} c={i % 3 === 1 ? C.steel : '#2a3a5e'} r={0.006} />
          {[0, 1].map((k) => <mesh key={k} position={[0.12 + k * 0.03, 0, 0.012]} material={mat(k ? '#3ddc97' : C.cyan, { glow: 1.4 })} dispose={null}><circleGeometry args={[0.009, 12]} /></mesh>)}
          <B s={[0.16, step * 0.16, 0.024]} position={[-0.06, 0, 0]} c={C.navy} r={0.003} />
        </group>
      ))}
    </group>
  )
}
export default function ITSolutions() {
  const cloud = useRef(), pulses = useRef([])
  useTick((t) => {
    cloud.current.position.y = 1.38 + Math.sin(t * 0.8) * 0.025
    pulses.current.forEach((p, i) => { if (p) p.position.y = 0.95 + ((t * 0.22 + i * 0.33) % 1) * 0.36 })
  })
  return (
    <group>
      <B s={[1.5, 0.05, 0.85]} c={C.pale} position={[0, 0.025, 0]} r={0.03} />
      <Rack h={0.78} units={6} position={[-0.47, 0.05, 0]} />
      <Rack h={0.94} units={8} position={[0, 0.05, 0]} />
      <Rack h={0.66} units={5} position={[0.47, 0.05, 0]} />
      {[[-0.47, 0.83], [0, 0.99], [0.47, 0.71]].map(([x, y], i) => (
        <group key={x}>
          <Rod from={[x, y, 0]} to={[x * 0.55, 1.34, 0]} r={0.011} c={C.blue} />
          <group ref={(el) => { pulses.current[i] = el }} position={[x * 0.72, 1.1, 0]}><Ball r={0.026} c={C.cyan} m={{ glow: 0.7 }} /></group>
        </group>
      ))}
      <group ref={cloud} position={[0, 1.38, 0]}>
        <Ball r={0.2} position={[0, 0.12, 0]} /><Ball r={0.15} position={[-0.23, 0.05, 0]} /><Ball r={0.16} position={[0.22, 0.06, 0]} /><Ball r={0.11} position={[0.38, 0.01, 0]} /><Ball r={0.1} position={[-0.38, 0, 0]} />
        <Cyl a={[0.095, 0.095, 0.7]} rotation={[0, 0, Math.PI / 2]} position={[0, 0, 0]} />
      </group>
    </group>
  )
}
