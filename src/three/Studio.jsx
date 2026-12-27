import { Environment, Lightformer } from '@react-three/drei'

// Soft studio lighting built from light panels, so no HDR file has to be downloaded.
export function Studio({ shadow = 3, floor = true, children }) {
  return (
    <>
      <ambientLight intensity={0.18} />
      <directionalLight position={[4.5, 9, 6]} intensity={1.75} castShadow shadow-mapSize={[2048, 2048]} shadow-radius={5} shadow-bias={-0.0004} shadow-normalBias={0.02} shadow-camera-left={-shadow} shadow-camera-right={shadow} shadow-camera-top={shadow} shadow-camera-bottom={-shadow} />
      <Environment resolution={128} frames={1} environmentIntensity={0.62}>
        <color attach="background" args={['#dfe8f3']} />
        <Lightformer intensity={2.6} position={[0, 6, 3]} rotation-x={Math.PI / 2} scale={[9, 7, 1]} />
        <Lightformer intensity={1.4} position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#cfe9ff" />
        <Lightformer intensity={1.2} position={[6, 2, 0]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
      </Environment>
      {children}
      {floor && <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><shadowMaterial opacity={0.2} color="#0b1220" /></mesh>}
    </>
  )
}
