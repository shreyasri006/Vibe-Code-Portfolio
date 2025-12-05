'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function ProjectPreview3D() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, i * 0.3 - 0.3, 0]}>
          <boxGeometry args={[1, 0.2, 1]} />
          <meshStandardMaterial
            color={i === 0 ? '#00D9FF' : i === 1 ? '#8B5CF6' : '#00D9FF'}
            emissive={i === 0 ? '#00D9FF' : i === 1 ? '#8B5CF6' : '#00D9FF'}
            emissiveIntensity={0.2}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}
