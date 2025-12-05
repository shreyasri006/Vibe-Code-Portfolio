'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Scroll3DObject() {
  const meshRef = useRef<THREE.Mesh>(null)
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (meshRef.current && groupRef.current) {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollOffset = scrollHeight > 0 ? window.scrollY / scrollHeight : 0
      
      groupRef.current.rotation.y = scrollOffset * Math.PI * 2
      groupRef.current.rotation.x = Math.sin(scrollOffset * Math.PI) * 0.5
      groupRef.current.position.y = Math.sin(scrollOffset * Math.PI * 2) * 2
      groupRef.current.position.z = scrollOffset * 5 - 2.5
      meshRef.current.rotation.z += 0.01
    }
  })

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial
          color="#00D9FF"
          emissive="#00D9FF"
          emissiveIntensity={0.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI * 2) / 3) * 1.5,
            Math.sin((i * Math.PI * 2) / 3) * 1.5,
            0,
          ]}
        >
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial
            color="#8B5CF6"
            emissive="#8B5CF6"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}
