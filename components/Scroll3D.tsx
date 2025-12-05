'use client'

import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useScroll } from '@react-three/drei'
import * as THREE from 'three'

export function Scroll3D({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const scroll = useScroll()

  useFrame(() => {
    if (groupRef.current) {
      // Parallax effect based on scroll
      const offset = scroll.offset
      groupRef.current.position.y = offset * viewport.height * 0.5
      groupRef.current.rotation.y = offset * Math.PI * 0.5
      groupRef.current.rotation.x = Math.sin(offset * Math.PI) * 0.2
    }
  })

  return <group ref={groupRef}>{children}</group>
}

// 3D Figure Component
export function FloatingFigure({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const { scroll } = useScroll()

  useFrame((state) => {
    if (meshRef.current) {
      const scrollOffset = scroll.offset
      // Move in 3D space based on scroll
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + scrollOffset * 10) * 0.3
      meshRef.current.position.x = position[0] + Math.cos(state.clock.elapsedTime * 0.5 + scrollOffset * 10) * 0.2
      meshRef.current.position.z = position[2] + scrollOffset * 5
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5 + scrollOffset * Math.PI
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[0.3, 1]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  )
}

// 3D Card Component
export function Card3D({ position, rotation }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const { scroll } = useScroll()

  useFrame(() => {
    if (meshRef.current) {
      const scrollOffset = scroll.offset
      meshRef.current.rotation.y = rotation?.[1] || 0 + scrollOffset * Math.PI * 0.5
      meshRef.current.position.z = position[2] + scrollOffset * 3
    }
  })

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <boxGeometry args={[2, 1, 0.1]} />
      <meshStandardMaterial
        color="#00D9FF"
        emissive="#00D9FF"
        emissiveIntensity={0.3}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

