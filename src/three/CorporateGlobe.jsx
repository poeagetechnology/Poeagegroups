import { useLayoutEffect, useMemo, useRef } from 'react'
import { CatmullRomCurve3, Object3D, Vector3 } from 'three'
import land from '../data/globe-points.json'
import { Ball, C, mat, useTick } from './kit.jsx'
import { Studio } from './Studio.jsx'

const R = 1.36
const at = (lon, lat, r = R) => {
  const p = (lat * Math.PI) / 180, l = (lon * Math.PI) / 180
  return new Vector3(Math.cos(p) * Math.sin(l) * r, Math.sin(p) * r, Math.cos(p) * Math.cos(l) * r)
}
const ERODE = [77.55, 11.43], CHENNAI = [80.22, 13.01]

function Pin({ lon, lat, color, h }) {
  const ref = useRef()
  useLayoutEffect(() => { ref.current.lookAt(ref.current.getWorldPosition(new Vector3()).multiplyScalar(2)) }, [])
  return (
    <group position={at(lon, lat)}>
      <group ref={ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, h / 2]} material={mat(color)}><cylinderGeometry args={[0.008, 0.008, h, 10]} /></mesh>
        <Ball r={0.036} position={[0, 0, h]} c={color} m={{ glow: 0.25 }} />
      </group>
    </group>
  )
}

export default function CorporateGlobe() {
  const dots = useRef(), spin = useRef()
  useLayoutEffect(() => {
    const o = new Object3D()
    for (let i = 0; i < land.length / 2; i++) {
      const p = at(land[i * 2] / 10, land[i * 2 + 1] / 10, R + 0.004)
      o.position.copy(p)
      o.lookAt(p.clone().multiplyScalar(2))
      o.updateMatrix()
      dots.current.setMatrixAt(i, o.matrix)
    }
    dots.current.instanceMatrix.needsUpdate = true
    dots.current.computeBoundingSphere()
  }, [])
  const arc = useMemo(() => {
    const a = at(...ERODE, R + 0.2), b = at(...CHENNAI, R + 0.14)
    return new CatmullRomCurve3([a, a.clone().add(b).multiplyScalar(0.56), b])
  }, [])
  useTick((t) => { spin.current.rotation.y = -1.36 + Math.sin((t - 1.2) * 0.25) * 0.3 })
  return (
    <Studio floor={false}>
      <group position={[0, 1.36, 0]} rotation={[0.2, 0, 0]}>
        <group ref={spin}>
          <mesh castShadow><sphereGeometry args={[R, 72, 48]} /><meshStandardMaterial color="#eaf0f8" roughness={0.55} /></mesh>
          <instancedMesh ref={dots} args={[undefined, undefined, land.length / 2]}><circleGeometry args={[0.0135, 8]} /><meshStandardMaterial color={C.blue} roughness={0.6} /></instancedMesh>
          <Pin lon={ERODE[0]} lat={ERODE[1]} color="#e4572e" h={0.2} />
          <Pin lon={CHENNAI[0]} lat={CHENNAI[1]} color={C.cyan} h={0.14} />
          <mesh><tubeGeometry args={[arc, 24, 0.006, 6]} /><meshStandardMaterial color={C.navy} /></mesh>
        </group>
      </group>
    </Studio>
  )
}
