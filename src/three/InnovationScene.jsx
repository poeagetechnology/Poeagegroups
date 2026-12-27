import { useRef } from 'react'
import { DoubleSide } from 'three'
import { B, Ball, C, Cyl, Rod, mat, useTick } from './kit.jsx'
import { Studio } from './Studio.jsx'

const GOLD = '#d9a441'

function Chip({ core }) {
  return (
    <group>
      <B s={[1.02, 0.09, 1.02]} r={0.04} c={C.navy} />
      <B s={[0.62, 0.05, 0.62]} r={0.03} c={C.steel} m={{ metal: 0.6, rough: 0.3 }} position={[0, 0.06, 0]} />
      <mesh ref={core} position={[0, 0.092, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mat(C.cyan, { glow: 0.9 })} dispose={null}><planeGeometry args={[0.36, 0.36]} /></mesh>
      {Array.from({ length: 7 }, (_, i) => -0.42 + i * 0.14).flatMap((p) => [[p, 0.54, 0], [p, -0.54, 0], [0.54, p, 1], [-0.54, p, 1]]).map(([x, z, side], i) => (
        <B key={i} s={side ? [0.1, 0.025, 0.05] : [0.05, 0.025, 0.1]} r={0.006} c={GOLD} m={{ metal: 0.7, rough: 0.3 }} position={[x, -0.015, z]} />
      ))}
    </group>
  )
}

function Rover({ wheels }) {
  return (
    <group>
      <B s={[0.5, 0.13, 0.36]} r={0.05} position={[0, 0.15, 0]} />
      <B s={[0.44, 0.03, 0.3]} r={0.012} c={C.navy} position={[0, 0.225, 0]} />
      <B s={[0.02, 0.05, 0.22]} r={0.008} c={C.cyan} m={{ glow: 0.8 }} position={[0.25, 0.16, 0]} />
      <B s={[0.24, 0.17, 0.22]} r={0.02} c={GOLD} m={{ rough: 0.7 }} position={[-0.05, 0.325, 0]} />
      <Cyl a={[0.012, 0.012, 0.18]} seg={8} c={C.steel} position={[0.17, 0.32, 0]} />
      <Cyl a={[0.045, 0.045, 0.05]} c={C.blue} position={[0.17, 0.42, 0]} />
      {[-0.16, 0.16].flatMap((x) => [-0.17, 0.17].map((z) => (
        <group key={`${x}${z}`} position={[x, 0.08, z]} ref={(el) => { if (el) wheels.current[`${x}${z}`] = el }}>
          <Cyl a={[0.08, 0.08, 0.06]} c={C.navy} rotation={[Math.PI / 2, 0, 0]} seg={28} />
          <B s={[0.12, 0.018, 0.064]} c={C.steel} />
        </group>
      )))}
    </group>
  )
}

function Drone({ rotors }) {
  return (
    <group>
      <B s={[0.26, 0.09, 0.2]} r={0.04} c={C.blue} />
      <Ball r={0.05} c={C.navy} position={[0, -0.055, 0.04]} m={{ rough: 0.15 }} />
      {[[-0.27, -0.2], [0.27, -0.2], [-0.27, 0.2], [0.27, 0.2]].map(([x, z], i) => (
        <group key={i}>
          <Rod from={[x * 0.35, 0.01, z * 0.35]} to={[x, 0.045, z]} r={0.016} c={C.white} />
          <Cyl a={[0.03, 0.03, 0.05]} c={C.navy} position={[x, 0.06, z]} seg={16} />
          <group position={[x, 0.092, z]} ref={(el) => { rotors.current[i] = el }}><B s={[0.27, 0.006, 0.028]} r={0.002} c={C.steel} /></group>
          <mesh position={[x, 0.09, z]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.15, 0.008, 8, 40]} /><meshStandardMaterial color={C.cyan} roughness={0.4} /></mesh>
        </group>
      ))}
    </group>
  )
}

// A rover circling a processor while a drone scans from above. Used on the Innovation page only.
export default function InnovationScene() {
  const core = useRef(), rover = useRef(), drone = useRef(), beam = useRef()
  const wheels = useRef({}), rotors = useRef([])
  useTick((t) => {
    const a = 0.75 + (t - 1.2) * 0.22
    rover.current.position.set(Math.cos(a) * 1.16, 0.14, Math.sin(a) * 1.16)
    rover.current.rotation.y = -a - Math.PI / 2
    Object.values(wheels.current).forEach((w) => { w.rotation.z = t * 3 })
    drone.current.position.set(Math.sin(t * 0.5) * 0.22 - 0.1, 1.62 + Math.sin(t * 1.1) * 0.05, Math.cos(t * 0.5) * 0.12)
    drone.current.rotation.z = -Math.cos(t * 0.5) * 0.07
    rotors.current.forEach((r, i) => { if (r) r.rotation.y = t * (i % 2 ? 22 : -22) + i })
    beam.current.material.opacity = 0.16 + Math.sin(t * 2) * 0.05
    core.current.scale.setScalar(1 + Math.sin(t * 2) * 0.04)
  })
  return (
    <Studio shadow={2.8}>
      <Cyl a={[1.62, 1.68, 0.13]} seg={96} position={[0, 0.065, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.134, 0]} receiveShadow><ringGeometry args={[0.98, 1.34, 96]} /><meshStandardMaterial color="#dbe6f5" roughness={0.6} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.136, 0]}><ringGeometry args={[1.15, 1.17, 96]} /><meshStandardMaterial color={C.cyan} /></mesh>
      <group position={[0, 0.36, 0]} rotation={[0, 0.5, 0]}><Chip core={core} /></group>
      <Cyl a={[0.3, 0.4, 0.2]} c={C.white} position={[0, 0.23, 0]} />
      <group ref={rover}><Rover wheels={wheels} /></group>
      <group ref={drone}>
        <Drone rotors={rotors} />
        <mesh ref={beam} position={[0, -0.64, 0.04]}><coneGeometry args={[0.44, 1.12, 48, 1, true]} /><meshBasicMaterial color={C.cyan} transparent opacity={0.18} side={DoubleSide} depthWrite={false} toneMapped={false} /></mesh>
      </group>
    </Studio>
  )
}
