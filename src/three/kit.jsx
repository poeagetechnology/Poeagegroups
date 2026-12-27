import { createContext, useContext, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshStandardMaterial } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const C = { white: '#f4f7fb', pale: '#d5dfec', steel: '#8c9bb3', navy: '#16233f', blue: '#1e40af', cyan: '#06b6d4' }

// Materials and rounded boxes are shared, so eight models stay cheap on memory.
const materials = new Map()
export function mat(color, { rough = 0.42, metal = 0.05, glow = 0 } = {}) {
  const key = [color, rough, metal, glow].join()
  if (!materials.has(key)) materials.set(key, new MeshStandardMaterial({ color, roughness: rough, metalness: metal, emissive: glow ? color : '#000000', emissiveIntensity: glow }))
  return materials.get(key)
}
const boxes = new Map()
function boxGeo(w, h, d, r) {
  const key = [w, h, d, r].join()
  if (!boxes.has(key)) boxes.set(key, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)))
  return boxes.get(key)
}

export function B({ s, r = 0.02, c = C.white, m, ...rest }) {
  return <mesh geometry={boxGeo(s[0], s[1], s[2], r)} material={mat(c, m)} castShadow receiveShadow dispose={null} {...rest} />
}
export function Cyl({ a, c = C.white, m, seg = 40, ...rest }) {
  return <mesh material={mat(c, m)} castShadow receiveShadow dispose={null} {...rest}><cylinderGeometry args={[a[0], a[1], a[2], seg]} /></mesh>
}
export function Ball({ r, c = C.white, m, ...rest }) {
  return <mesh material={mat(c, m)} castShadow receiveShadow dispose={null} {...rest}><sphereGeometry args={[r, 28, 20]} /></mesh>
}

// A thin rod between two points.
export function Rod({ from, to, r = 0.012, c = C.steel, m }) {
  const { pos, rot, len } = useMemo(() => {
    const d = [to[0] - from[0], to[1] - from[1], to[2] - from[2]]
    const l = Math.hypot(...d)
    return { len: l, pos: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2], rot: [Math.atan2(Math.hypot(d[0], d[2]), d[1]), Math.atan2(d[0], d[2])] }
  }, [from, to])
  return <group position={pos} rotation={[0, rot[1], 0]}><Cyl a={[r, r, len]} seg={8} c={c} m={m} rotation={[rot[0], 0, 0]} /></group>
}

// Still renders (posters) use one fixed moment so they match the live scene's first frame.
export const StillContext = createContext(false)
export const STILL_TIME = 1.2
export function useTick(fn) {
  const still = useContext(StillContext)
  useFrame((state, delta) => fn(still ? STILL_TIME : state.clock.elapsedTime + STILL_TIME, still ? 1 : Math.min(delta, 0.05), still))
}
