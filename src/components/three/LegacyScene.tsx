import { Component, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

function LegacyNumber() {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const innerRing = useRef<THREE.Mesh>(null)

  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 7)
    shape.lineTo(5, 7)
    shape.lineTo(5, 6)
    shape.lineTo(3.35, 0)
    shape.lineTo(2, 0)
    shape.lineTo(3.6, 6)
    shape.lineTo(0, 6)
    shape.closePath()
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.8,
      bevelEnabled: true,
      bevelSize: 0.1,
      bevelThickness: 0.12,
      bevelSegments: 4,
      curveSegments: 24,
    })
    geometry.center()
    return geometry
  }, [])

  const particles = useMemo(() => {
    const count = 620
    const positions = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2
      const radius = 7.2 + ((index % 7) * 0.72)
      const vertical = ((index % 23) - 11) * 0.35
      positions[index * 3] = Math.cos(angle) * radius * (0.68 + ((index % 5) * 0.08))
      positions[index * 3 + 1] = vertical
      positions[index * 3 + 2] = Math.sin(angle) * radius * 0.28 - 2.2
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (!group.current) return
    const pointerX = state.pointer.x * 0.28
    const pointerY = state.pointer.y * 0.16
    group.current.rotation.y += (pointerX - group.current.rotation.y) * Math.min(delta * 3.5, 1)
    group.current.rotation.x += (-pointerY - group.current.rotation.x) * Math.min(delta * 2.8, 1)
    if (ring.current) {
      ring.current.rotation.z += delta * 0.14
      ring.current.rotation.x = Math.PI * 0.5
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.2
      innerRing.current.rotation.x = Math.PI * 0.52
    }
  })

  return (
    <group ref={group} position={[0, -0.15, 0]}>
      <mesh geometry={geometry} scale={0.52}>
        <meshStandardMaterial color="#d8b04a" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh ref={ring} position={[0, 0.25, -0.8]}>
        <torusGeometry args={[4.7, 0.028, 12, 120]} />
        <meshStandardMaterial color="#d8b04a" metalness={0.75} roughness={0.32} transparent opacity={0.54} />
      </mesh>
      <mesh ref={innerRing} position={[0, 0.25, -1.05]}>
        <torusGeometry args={[3.15, 0.018, 10, 100]} />
        <meshStandardMaterial color="#b8232f" metalness={0.55} roughness={0.4} transparent opacity={0.4} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.024} color="#d8b04a" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  )
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.38} />
      <directionalLight position={[4, 7, 6]} intensity={2.3} color="#fff5d6" />
      <pointLight position={[-5, 1, 3]} intensity={7} color="#d8b04a" />
      <pointLight position={[5, -3, 4]} intensity={4.5} color="#b8232f" />
      <pointLight position={[0, 5, -4]} intensity={3} color="#0f6b41" />
    </>
  )
}

interface LegacySceneProps {
  reduced: boolean
}

function LegacySceneCanvas({ reduced }: LegacySceneProps) {
  return (
    <Canvas
      dpr={[1, 1.45]}
      camera={{ position: [0, 0, 8], fov: 38 }}
      frameloop={reduced ? 'demand' : 'always'}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <SceneLights />
      <LegacyNumber />
      <fog attach="fog" args={['#080a09', 10, 19]} />
    </Canvas>
  )
}

interface ErrorBoundaryState {
  failed: boolean
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { failed: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <div className="three-fallback">Interactive legacy mark unavailable</div>
    }
    return this.props.children
  }
}

export function LegacyScene() {
  const reduced = useReducedMotion() ?? false

  return (
    <div className="hero-visual three-canvas" aria-hidden="true">
      <SceneErrorBoundary>
        <LegacySceneCanvas reduced={reduced} />
      </SceneErrorBoundary>
    </div>
  )
}
