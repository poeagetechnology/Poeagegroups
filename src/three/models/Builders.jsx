import { useRef } from 'react'
import { B, C, Cyl, Rod, useTick } from '../kit.jsx'

const floors = Array.from({ length: 8 }, (_, i) => i)
const cols = [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]]

export default function Builders({ accent }) {
  const jib = useRef(), load = useRef()
  useTick((t) => {
    jib.current.rotation.y = -0.55 + Math.sin(t * 0.35) * 0.45
    load.current.position.y = Math.sin(t * 0.6) * 0.07
  })
  return (
    <group>
      <group position={[-0.2, 0, 0.05]}>
        <B s={[0.78, 0.06, 0.78]} c={C.pale} position={[0, 0.03, 0]} />
        {floors.map((f) => (
          <group key={f} position={[0, 0.06 + f * 0.17, 0]}>
            {f < 5 && <B s={[0.56, 0.14, 0.56]} c={f % 2 ? C.blue : '#2a52cc'} m={{ rough: 0.15, metal: 0.35 }} position={[0, 0.07, 0]} r={0.008} />}
            {f < 5 && [-0.18, 0, 0.18].map((x) => <B key={x} s={[0.018, 0.14, 0.585]} position={[x, 0.07, 0]} r={0.004} />)}
            {f >= 5 && cols.map(([x, z]) => <B key={`${x}${z}`} s={[0.045, 0.15, 0.045]} c={C.steel} position={[x, 0.075, z]} r={0.006} />)}
            <B s={[0.62, 0.03, 0.62]} position={[0, 0.155, 0]} r={0.008} />
          </group>
        ))}
        {cols.map(([x, z]) => <Cyl key={`${x}${z}`} a={[0.008, 0.008, 0.12]} seg={6} c={accent} position={[x, 1.48, z]} />)}
      </group>
      <group position={[0.46, 0, -0.18]}>
        <B s={[0.24, 0.07, 0.24]} c={C.navy} position={[0, 0.035, 0]} />
        {[[-0.045, -0.045], [0.045, -0.045], [-0.045, 0.045], [0.045, 0.045]].map(([x, z]) => <Cyl key={`${x}${z}`} a={[0.011, 0.011, 1.6]} seg={8} c={accent} position={[x, 0.85, z]} />)}
        {Array.from({ length: 10 }, (_, i) => <Rod key={i} from={[i % 2 ? 0.045 : -0.045, 0.1 + i * 0.155, 0.045]} to={[i % 2 ? -0.045 : 0.045, 0.1 + (i + 1) * 0.155, 0.045]} r={0.006} c={accent} />)}
        <group position={[0, 1.68, 0]} ref={jib}>
          <B s={[0.13, 0.13, 0.13]} c={C.navy} />
          <B s={[1.02, 0.045, 0.045]} c={accent} position={[-0.42, 0.05, 0]} r={0.008} />
          <B s={[0.34, 0.045, 0.045]} c={accent} position={[0.22, 0.05, 0]} r={0.008} />
          <B s={[0.12, 0.14, 0.1]} c={C.navy} position={[0.34, -0.02, 0]} />
          <Rod from={[0, 0.06, 0]} to={[0, 0.26, 0]} r={0.012} c={accent} />
          <Rod from={[0, 0.26, 0]} to={[-0.8, 0.07, 0]} r={0.006} c={C.navy} />
          <Rod from={[0, 0.26, 0]} to={[0.34, 0.07, 0]} r={0.006} c={C.navy} />
          <group position={[-0.78, 0, 0]}><Rod from={[0, 0.03, 0]} to={[0, -0.22, 0]} r={0.005} c={C.navy} /><group ref={load}><B s={[0.2, 0.04, 0.08]} c={C.steel} position={[0, -0.27, 0]} /></group></group>
        </group>
      </group>
      <B s={[0.2, 0.09, 0.12]} c={accent} position={[0.42, 0.045, 0.36]} />
      <B s={[0.16, 0.07, 0.12]} c={C.pale} position={[0.44, 0.125, 0.36]} />
    </group>
  )
}
