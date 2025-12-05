'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function NeuralNode({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime + position[0]) * 0.2
      meshRef.current.rotation.y = Math.cos(state.clock.elapsedTime + position[1]) * 0.2
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <icosahedronGeometry args={[0.15, 1]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

function Connection({ start, end, color }: { start: [number, number, number]; end: [number, number, number]; color: string }) {
  const points = [start, end]
  const geometry = new THREE.BufferGeometry().setFromPoints(points.map(p => new THREE.Vector3(...p)))

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color={color} opacity={0.3} transparent />
    </line>
  )
}

export function Hero3D() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  const nodes: Array<{ position: [number, number, number]; color: string }> = [
    { position: [-1, 1, 0], color: '#00D9FF' },
    { position: [0, 1.5, 0], color: '#8B5CF6' },
    { position: [1, 1, 0], color: '#00D9FF' },
    { position: [-1.5, 0, 0], color: '#8B5CF6' },
    { position: [-0.5, 0, 0.5], color: '#00D9FF' },
    { position: [0.5, 0, -0.5], color: '#8B5CF6' },
    { position: [1.5, 0, 0], color: '#00D9FF' },
    { position: [-1, -1, 0], color: '#8B5CF6' },
    { position: [0, -1.5, 0], color: '#00D9FF' },
    { position: [1, -1, 0], color: '#8B5CF6' },
  ]

  const connections: Array<{ start: number; end: number }> = [
    { start: 0, end: 1 },
    { start: 1, end: 2 },
    { start: 0, end: 3 },
    { start: 1, end: 4 },
    { start: 2, end: 6 },
    { start: 3, end: 4 },
    { start: 4, end: 5 },
    { start: 5, end: 6 },
    { start: 3, end: 7 },
    { start: 4, end: 8 },
    { start: 5, end: 8 },
    { start: 6, end: 9 },
    { start: 7, end: 8 },
    { start: 8, end: 9 },
  ]

  return (
    <group ref={groupRef}>
      {nodes.map((node, idx) => (
        <NeuralNode key={idx} position={node.position} color={node.color} />
      ))}
      {connections.map((conn, idx) => (
        <Connection
          key={idx}
          start={nodes[conn.start].position}
          end={nodes[conn.end].position}
          color={nodes[conn.start].color}
        />
      ))}
    </group>
  )
}
