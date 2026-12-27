import { useRef } from 'react'
import { B, Ball, C, Cyl, Rod, useTick } from '../kit.jsx'

const nodes = [[0.42, 0.95, -0.1], [0.68, 1.22, 0.05], [0.72, 0.86, -0.28], [0.38, 1.36, -0.22], [0.72, 1.5, -0.2]]
const links = [[0, 1], [0, 2], [1, 2], [0, 3], [1, 4], [3, 4], [1, 3]]

export default function Technology({ accent }) {
  const shoulder = useRef(), elbow = useRef(), wrist = useRef(), base = useRef(), net = useRef()
  useTick((t) => {
    base.current.rotation.y = 0.35 + Math.sin(t * 0.5) * 0.3
    shoulder.current.rotation.z = 0.32 + Math.sin(t * 0.7) * 0.12
    elbow.current.rotation.z = -1.75 + Math.sin(t * 0.7 + 1) * 0.16
    wrist.current.rotation.z = -0.95 - Math.sin(t * 0.7) * 0.1
    net.current.position.y = Math.sin(t * 0.9) * 0.025
  })
  return (
    <group>
      <group position={[-0.28, 0, 0.05]} ref={base}>
        <Cyl a={[0.27, 0.32, 0.12]} c={C.navy} position={[0, 0.06, 0]} />
        <Cyl a={[0.21, 0.23, 0.18]} position={[0, 0.2, 0]} />
        <group position={[0, 0.36, 0]} ref={shoulder}>
          <Cyl a={[0.15, 0.15, 0.3]} c={accent} rotation={[Math.PI / 2, 0, 0]} />
          <B s={[0.18, 0.72, 0.16]} r={0.07} position={[0, 0.38, 0]} />
          <B s={[0.05, 0.46, 0.17]} r={0.02} c={C.blue} position={[0, 0.38, 0]} />
          <group position={[0, 0.76, 0]} ref={elbow}>
            <Cyl a={[0.125, 0.125, 0.26]} c={accent} rotation={[Math.PI / 2, 0, 0]} />
            <B s={[0.14, 0.52, 0.13]} r={0.055} position={[0, 0.28, 0]} />
            <group position={[0, 0.56, 0]} ref={wrist}>
              <Cyl a={[0.085, 0.085, 0.19]} c={C.navy} rotation={[Math.PI / 2, 0, 0]} />
              <Cyl a={[0.06, 0.07, 0.12]} position={[0, 0.11, 0]} c={C.steel} m={{ metal: 0.7, rough: 0.3 }} />
              <B s={[0.24, 0.05, 0.1]} position={[0, 0.19, 0]} c={C.navy} />
              <B s={[0.035, 0.16, 0.08]} position={[-0.09, 0.28, 0]} c={C.steel} m={{ metal: 0.7, rough: 0.3 }} />
              <B s={[0.035, 0.16, 0.08]} position={[0.09, 0.28, 0]} c={C.steel} m={{ metal: 0.7, rough: 0.3 }} />
            </group>
          </group>
        </group>
      </group>
      <group ref={net}>
        {links.map(([a, b]) => <Rod key={`${a}${b}`} from={nodes[a]} to={nodes[b]} c={C.steel} />)}
        {nodes.map((p, i) => <Ball key={i} r={i === 1 ? 0.085 : 0.06} position={p} c={i % 2 ? accent : C.blue} m={{ rough: 0.25 }} />)}
      </group>
      <B s={[0.34, 0.16, 0.34]} c={accent} position={[0.48, 0.08, 0.3]} r={0.03} />
      <B s={[0.2, 0.14, 0.2]} position={[0.48, 0.23, 0.3]} r={0.03} />
    </group>
  )
}
