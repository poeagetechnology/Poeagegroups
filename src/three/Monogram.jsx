import { useMemo } from 'react'
import { ExtrudeGeometry, Shape } from 'three'
import { B, mat } from './kit.jsx'

// The three leaf-shaped bars of the Poeage mark, in the logo's own 378-unit grid.
const bars = [
  { x: 121.5, y: 224.5, w: 67, h: 207, r: 0 },
  { x: 190.8, y: 97.3, w: 67, h: 136, r: Math.PI / 3 },
  { x: 233, y: 217.7, w: 62, h: 138, r: -0.815 },
]
function leaf(w, h) {
  const s = new Shape(), R = 38, k = 6, x = -w / 2, y = -h / 2
  s.moveTo(x + R, y); s.lineTo(x + w - k, y); s.quadraticCurveTo(x + w, y, x + w, y + k)
  s.lineTo(x + w, y + h - R); s.quadraticCurveTo(x + w, y + h, x + w - R, y + h)
  s.lineTo(x + k, y + h); s.quadraticCurveTo(x, y + h, x, y + h - k)
  s.lineTo(x, y + R); s.quadraticCurveTo(x, y, x + R, y)
  return s
}
const U = 1 / 378

export default function Monogram(props) {
  const geos = useMemo(() => bars.map((b) => {
    const g = new ExtrudeGeometry(leaf(b.w, b.h), { depth: 16, bevelEnabled: true, bevelSize: 1.5, bevelThickness: 2, bevelSegments: 2, curveSegments: 14 })
    return g
  }), [])
  return (
    <group {...props}>
      <B s={[1, 1, 0.16]} r={0.1} c="#0b3fe0" m={{ rough: 0.28, metal: 0.1 }} />
      {bars.map((b, i) => <mesh key={i} geometry={geos[i]} material={mat('#ffffff', { rough: 0.35 })} scale={U} position={[(b.x - 189) * U, (189 - b.y) * U, 0.075]} rotation={[0, 0, b.r]} castShadow />)}
    </group>
  )
}
