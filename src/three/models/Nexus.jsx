import { useRef } from 'react'
import { Ball, C, Cyl, Rod, useTick } from '../kit.jsx'

function Person({ c, scale = 1, ...rest }) {
  return (
    <group scale={scale} {...rest}>
      <Cyl a={[0.045, 0.125, 0.34]} c={c} position={[0, 0.17, 0]} />
      <Ball r={0.105} c={c} position={[0, 0.34, 0]} scale={[1, 0.55, 1]} />
      <Ball r={0.095} c={C.white} position={[0, 0.49, 0]} />
    </group>
  )
}
const ring = Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.3; return [Math.cos(a) * 0.6, 0.09, Math.sin(a) * 0.6] })
const high = [[-0.3, 1.18, -0.08], [0.02, 1.42, 0], [0.34, 1.15, 0.06], [0.05, 0.98, 0.2]]

export default function Nexus({ accent }) {
  const spin = useRef(), net = useRef()
  useTick((t) => {
    spin.current.rotation.y = t * 0.16
    net.current.rotation.y = -t * 0.16
  })
  return (
    <group>
      <group ref={spin}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} castShadow receiveShadow><torusGeometry args={[0.6, 0.022, 10, 80]} /><meshStandardMaterial color={accent} roughness={0.4} /></mesh>
        {ring.map((p, i) => <group key={i}><Cyl a={[0.15, 0.16, 0.06]} c={C.pale} position={[p[0], 0.05, p[2]]} /><Person position={p} c={i % 2 ? accent : C.blue} scale={0.92} /><Rod from={[p[0], 0.05, p[2]]} to={[0, 0.05, 0]} r={0.011} /></group>)}
      </group>
      <Cyl a={[0.24, 0.27, 0.14]} position={[0, 0.07, 0]} c={C.navy} />
      <Person position={[0, 0.14, 0]} c={accent} scale={1.35} />
      <group ref={net}>
        {[[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]].map(([a, b]) => <Rod key={`${a}${b}`} from={high[a]} to={high[b]} r={0.009} />)}
        {high.map((p, i) => <Ball key={i} r={0.055} position={p} c={i % 2 ? accent : C.blue} />)}
      </group>
    </group>
  )
}
