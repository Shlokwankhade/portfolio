import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Sparkles, Environment } from '@react-three/drei'
import { useRef } from 'react'

function FloatingIcosahedron() {
  const meshRef = useRef()
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1
      meshRef.current.rotation.y += delta * 0.15
    }
  })
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#00D9FF"
          roughness={0.1}
          metalness={0.8}
          emissive="#7C3AED"
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Environment preset="city" />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <FloatingIcosahedron />
      <Sparkles count={200} scale={10} size={2} color="#00D9FF" speed={0.4} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  )
}