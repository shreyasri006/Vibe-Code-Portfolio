'use client'

import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particle({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y += Math.sin(state.clock.elapsedTime + position[0]) * 0.001
      meshRef.current.position.x += Math.cos(state.clock.elapsedTime + position[1]) * 0.001
      meshRef.current.rotation.z += 0.01
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshStandardMaterial
        color="#00D9FF"
        emissive="#00D9FF"
        emissiveIntensity={0.5}
        transparent
        opacity={0.6}
      />
    </mesh>
  )
}

export function Particles({ count = 100 }: { count?: number }) {
  const particles = useRef<THREE.Group>(null)

  useEffect(() => {
    if (particles.current) {
      // Create random particles
      for (let i = 0; i < count; i++) {
        const position: [number, number, number] = [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
        ]
        const particle = (
          <Particle key={i} position={position} />
        )
        // This will be handled by React Three Fiber
      }
    }
  }, [count])

  return (
    <group ref={particles}>
      {Array.from({ length: count }).map((_, i) => {
        const position: [number, number, number] = [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
        ]
        return <Particle key={i} position={position} />
      })}
    </group>
  )
}

