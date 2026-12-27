import { useRef } from 'react'
import { B, Ball, C, Cyl, useTick } from './kit.jsx'
import { Shop } from './models/Hub.jsx'
import { Studio } from './Studio.jsx'


const Tree = (p) => <group {...p}><Cyl a={[0.02, 0.025, 0.14]} position={[0, 0.07, 0]} c="#8a6b4d" seg={8} /><Ball r={0.11} position={[0, 0.22, 0]} c="#3f9f6b" m={{ rough: 0.8 }} /></group>

function Truck({ accent }) {
  return (
    <group>
      <B s={[0.4, 0.24, 0.2]} position={[-0.08, 0.19, 0]} /><B s={[0.14, 0.17, 0.19]} position={[0.21, 0.15, 0]} c={accent} /><B s={[0.02, 0.07, 0.15]} position={[0.28, 0.18, 0]} c={C.navy} />
      {[-0.2, 0.2].flatMap((x) => [-0.09, 0.09].map((z) => <Cyl key={`${x}${z}`} a={[0.05, 0.05, 0.03]} rotation={[Math.PI / 2, 0, 0]} position={[x, 0.05, z]} c={C.navy} seg={20} />))}
    </group>
  )
}

export default function Industry3DScene() {
  const truck = useRef(), smoke = useRef([])
  useTick((t) => {
    truck.current.position.x = -1.45 + ((t * 0.28 + 0.9) % 2.9)
    smoke.current.forEach((s, i) => { if (s) { const k = (t * 0.22 + i / 3) % 1; s.position.y = 1.22 + k * 0.42; s.scale.setScalar(0.45 + k * 0.7) } })
  })
  return (
    <Studio shadow={3}>
      <B s={[3.5, 0.12, 3]} position={[0, 0.06, 0]} r={0.05} />
      <group position={[0, 0.12, 0]}>
        <B s={[3.4, 0.012, 0.42]} position={[0, 0.006, 0.22]} c="#66748c" r={0.004} />
        {Array.from({ length: 9 }, (_, i) => <B key={i} s={[0.18, 0.004, 0.022]} position={[-1.5 + i * 0.375, 0.014, 0.22]} r={0.001} />)}
        <group position={[-0.95, 0, -0.7]}>
          <B s={[1.15, 0.5, 0.95]} position={[0, 0.25, 0]} c={C.blue} />
          {[-0.38, 0, 0.38].map((x) => <mesh key={x} position={[x, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.2, 0.2, 0.93, 3]} /><meshStandardMaterial color={C.white} roughness={0.5} flatShading /></mesh>)}
          <Cyl a={[0.065, 0.085, 1.05]} position={[0.42, 0.55, -0.32]} c={C.pale} /><Cyl a={[0.067, 0.067, 0.09]} position={[0.42, 0.98, -0.32]} c="#e4572e" />
          {[0, 1, 2].map((i) => <group key={i} ref={(el) => { smoke.current[i] = el }} position={[0.42, 1.3, -0.32]}><Ball r={0.08} /></group>)}
          {[-0.36, -0.1, 0.16, 0.42].map((x) => <B key={x} s={[0.16, 0.14, 0.02]} position={[x, 0.3, 0.48]} c="#a9d8ee" m={{ rough: 0.12 }} />)}
        </group>
        <group position={[0.35, 0, -0.85]}>
          <B s={[0.62, 0.98, 0.56]} position={[0, 0.49, 0]} />
          {[0.2, 0.42, 0.64].flatMap((y) => [-0.18, 0, 0.18].map((x) => <B key={`${x}${y}`} s={[0.11, 0.12, 0.02]} position={[x, y, 0.285]} c="#8fc7e6" m={{ rough: 0.12 }} />))}
          <B s={[0.17, 0.05, 0.02]} position={[0, 0.86, 0.288]} c="#d6336c" /><B s={[0.05, 0.17, 0.02]} position={[0, 0.86, 0.29]} c="#d6336c" />
        </group>
        <group position={[1.22, 0, -0.75]}>
          <B s={[0.72, 0.44, 0.9]} position={[0, 0.22, 0]} c={C.pale} /><B s={[0.78, 0.05, 0.96]} position={[0, 0.46, 0]} c={C.navy} />
          {[-0.18, 0.18].map((x) => <B key={x} s={[0.26, 0.27, 0.02]} position={[x, 0.145, 0.455]} c="#e08a1e" />)}
        </group>
        <Shop accent="#e4572e" position={[-0.95, 0, 0.95]} scale={0.72} />
        <group position={[0.75, 0, 0.98]}>
          <B s={[1.05, 0.34, 0.5]} position={[0, 0.17, 0]} /><B s={[0.34, 0.52, 0.54]} position={[0, 0.26, 0]} c={C.cyan} />
          {[-0.4, -0.25, 0.25, 0.4].map((x) => <B key={x} s={[0.09, 0.14, 0.02]} position={[x, 0.19, 0.255]} c={C.blue} />)}
          <Cyl a={[0.008, 0.008, 0.3]} position={[0, 0.66, 0]} seg={8} c={C.navy} /><B s={[0.14, 0.08, 0.01]} position={[0.075, 0.76, 0]} c="#e08a1e" />
        </group>
        <group ref={truck} position={[0, 0.012, 0.32]}><Truck accent="#1e40af" /></group>
        {[[-0.2, 1.2], [-0.12, 0.75], [1.5, 0.75], [1.5, 1.25], [-1.6, 0.7], [-0.18, -0.3], [1.55, -0.12]].map(([x, z]) => <Tree key={`${x}${z}`} position={[x, 0, z]} />)}
      </group>
    </Studio>
  )
}
