import { useRef } from 'react'
import { B, C, useTick } from '../kit.jsx'

function Browser({ w, h, accent, bars = 3, ...rest }) {
  return (
    <group {...rest}>
      <B s={[w, h, 0.03]} r={0.025} />
      <B s={[w, h * 0.16, 0.034]} position={[0, h * 0.42, 0.001]} c={accent} r={0.02} />
      {[0, 1, 2].map((i) => <mesh key={i} position={[-w / 2 + 0.05 + i * 0.045, h * 0.42, 0.021]}><circleGeometry args={[0.013, 16]} /><meshBasicMaterial color="#fff" /></mesh>)}
      <B s={[w * 0.4, h * 0.42, 0.02]} position={[-w * 0.23, -h * 0.02, 0.012]} c={C.pale} r={0.01} />
      {Array.from({ length: bars }, (_, i) => <B key={i} s={[w * (0.36 - i * 0.06), h * 0.07, 0.02]} position={[w * 0.23 - i * w * 0.03, h * 0.14 - i * h * 0.14, 0.012]} c={i ? C.steel : C.navy} r={0.008} />)}
      <B s={[w * 0.26, h * 0.12, 0.02]} position={[-w * 0.3, -h * 0.35, 0.014]} c={C.blue} r={0.014} />
    </group>
  )
}

export default function WebServices({ accent }) {
  const a = useRef(), b = useRef(), p = useRef()
  useTick((t) => {
    a.current.position.y = 1.18 + Math.sin(t * 0.8) * 0.03
    b.current.position.y = 1.02 + Math.sin(t * 0.8 + 1.8) * 0.035
    p.current.position.y = 0.42 + Math.sin(t * 0.8 + 3) * 0.025
  })
  return (
    <group position={[-0.05, 0, 0]}>
      <B s={[1.12, 0.055, 0.74]} r={0.025} c="#c3cfde" m={{ metal: 0.5, rough: 0.32 }} position={[0, 0.03, 0.16]} />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 11 }, (_, k) => <B key={`${r}${k}`} s={[0.068, 0.012, 0.062]} r={0.005} c={C.navy} position={[-0.4 + k * 0.08, 0.062, -0.06 + r * 0.075]} />))}
      <B s={[0.32, 0.008, 0.18]} c={C.steel} position={[0, 0.06, 0.4]} r={0.003} />
      <group position={[0, 0.06, -0.2]} rotation={[-0.2, 0, 0]}>
        <B s={[1.12, 0.74, 0.035]} r={0.025} c={C.navy} position={[0, 0.38, 0]} />
        <B s={[1.04, 0.65, 0.01]} r={0.004} c="#eaf1ff" m={{ glow: 0.12 }} position={[0, 0.385, 0.017]} />
        <B s={[1.04, 0.09, 0.012]} r={0.004} c={accent} position={[0, 0.665, 0.018]} />
        <B s={[0.44, 0.07, 0.012]} r={0.004} c={C.navy} position={[-0.25, 0.53, 0.018]} />
        <B s={[0.36, 0.035, 0.012]} r={0.004} c={C.steel} position={[-0.29, 0.44, 0.018]} />
        <B s={[0.18, 0.07, 0.012]} r={0.004} c={C.cyan} position={[-0.38, 0.35, 0.018]} />
        <B s={[0.4, 0.32, 0.012]} r={0.01} c="#bcd1ff" position={[0.26, 0.41, 0.018]} />
        {[-0.34, 0, 0.34].map((x) => <B key={x} s={[0.29, 0.14, 0.012]} r={0.01} c="#d6e2f7" position={[x, 0.16, 0.018]} />)}
      </group>
      <group ref={a} position={[-0.38, 1.18, 0]} rotation={[0, 0.32, 0]}><Browser w={0.58} h={0.4} accent={accent} /></group>
      <group ref={b} position={[0.42, 1.02, 0.12]} rotation={[0, -0.35, 0]}><Browser w={0.46} h={0.32} accent={C.navy} bars={2} /></group>
      <group ref={p} position={[0.74, 0.42, 0.34]} rotation={[0, -0.4, 0]}>
        <B s={[0.24, 0.48, 0.035]} r={0.035} c={C.navy} />
        <B s={[0.21, 0.42, 0.01]} r={0.004} c="#eaf1ff" m={{ glow: 0.12 }} position={[0, 0, 0.016]} />
        <B s={[0.17, 0.13, 0.012]} r={0.006} c={accent} position={[0, 0.11, 0.018]} />
        {[0, 1, 2].map((i) => <B key={i} s={[0.17, 0.035, 0.012]} r={0.006} c={C.pale} position={[0, -0.01 - i * 0.06, 0.018]} />)}
      </group>
    </group>
  )
}
