import { useRef } from 'react'
import { DoubleSide } from 'three'
import { B, Ball, C, Cyl, Rod, useTick } from '../kit.jsx'

const heights = [0.24, 0.38, 0.52, 0.72, 0.96]
const trend = heights.map((h, i) => [-0.42 + i * 0.22, h + 0.24, -0.3])

export default function DigitalMarketing({ accent }) {
  const horn = useRef(), waves = useRef([])
  useTick((t) => {
    horn.current.rotation.z = 0.2 + Math.sin(t * 1.1) * 0.045
    waves.current.forEach((w, i) => { if (w) w.scale.setScalar(1 + Math.sin(t * 2.2 - i * 0.8) * 0.06) })
  })
  return (
    <group position={[0.02, 0, 0]}>
      <B s={[1.35, 0.05, 1]} c={C.pale} position={[0, 0.025, 0]} r={0.025} />
      {heights.map((h, i) => <B key={i} s={[0.15, h, 0.15]} c={i === 4 ? accent : i % 2 ? '#3d63d6' : C.blue} position={[-0.42 + i * 0.22, 0.05 + h / 2, -0.3]} r={0.018} />)}
      {trend.slice(1).map((p, i) => <Rod key={i} from={trend[i]} to={p} r={0.014} c={C.navy} />)}
      {trend.slice(0, 4).map((p, i) => <Ball key={i} r={0.034} c={C.white} position={p} />)}
      <mesh position={[0.505, 1.255, -0.3]} rotation={[0, 0, -0.74]} castShadow><coneGeometry args={[0.065, 0.14, 24]} /><meshStandardMaterial color={C.navy} roughness={0.4} /></mesh>
      <group position={[-0.24, 0.4, 0.28]} rotation={[0, 0.45, 0]}>
        <group ref={horn}>
          <mesh rotation={[0, 0, -Math.PI / 2]} position={[0.14, 0, 0]} castShadow receiveShadow><cylinderGeometry args={[0.27, 0.095, 0.46, 48, 1, true]} /><meshStandardMaterial color={C.white} roughness={0.4} side={DoubleSide} /></mesh>
          <mesh rotation={[0, Math.PI / 2, 0]} position={[0.37, 0, 0]} castShadow><torusGeometry args={[0.27, 0.024, 12, 56]} /><meshStandardMaterial color={accent} roughness={0.4} /></mesh>
          <Cyl a={[0.1, 0.1, 0.2]} rotation={[0, 0, Math.PI / 2]} position={[-0.18, 0, 0]} c={accent} />
          <Cyl a={[0.07, 0.07, 0.05]} rotation={[0, 0, Math.PI / 2]} position={[-0.3, 0, 0]} c={C.navy} />
          <B s={[0.08, 0.24, 0.07]} position={[-0.14, -0.19, 0]} rotation={[0, 0, -0.16]} c={C.navy} r={0.03} />
          <Ball r={0.06} position={[0.13, 0, 0]} c={accent} />
          {[0, 1].map((i) => (
            <group key={i} ref={(el) => { waves.current[i] = el }} position={[0.4, 0, 0]}>
              <mesh rotation={[0, 0, -0.6]}><torusGeometry args={[0.16 + i * 0.12, 0.016, 8, 32, 1.2]} /><meshStandardMaterial color={C.cyan} /></mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  )
}
