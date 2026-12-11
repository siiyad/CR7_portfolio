import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

function LegacyNumber({ accent }: { accent: string }) {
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
    const next = new THREE.ExtrudeGeometry(shape, {
      depth: 0.74,
      bevelEnabled: true,
      bevelSize: 0.09,
      bevelThickness: 0.11,
      bevelSegments: 3,
      curveSegments: 18,
    })
    next.center()
    next.rotateZ(-0.06)
    return next
  }, [])

  const particles = useMemo(() => {
    const count = 420
    const positions = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2
      const radius = 6.4 + ((index % 7) * 0.64)
      const vertical = ((index % 23) - 11) * 0.3
      positions[index * 3] = Math.cos(angle) * radius * (0.68 + ((index % 5) * 0.08))
      positions[index * 3 + 1] = vertical
      positions[index * 3 + 2] = Math.sin(angle) * radius * 0.3 - 2
    }
    return positions
  }, [])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((state, delta) => {
    if (!group.current) return
    const pointerX = state.pointer.x * 0.22
    const pointerY = state.pointer.y * 0.12
    group.current.rotation.y += (pointerX - group.current.rotation.y) * Math.min(delta * 3.2, 1)
    group.current.rotation.x += (-pointerY - group.current.rotation.x) * Math.min(delta * 2.6, 1)
    if (ring.current) {
      ring.current.rotation.z += delta * 0.11
      ring.current.rotation.x = Math.PI * 0.5
    }
    if (innerRing.current) {
      innerRing.current.rotation.z -= delta * 0.16
      innerRing.current.rotation.x = Math.PI * 0.52
    }
  })

  return (
    <group ref={group} position={[0, -0.1, 0]}>
      <mesh geometry={geometry} scale={0.5}>
        <meshStandardMaterial color={accent} metalness={0.92} roughness={0.24} />
      </mesh>
      <mesh ref={ring} position={[0, 0.2, -0.8]}>
        <torusGeometry args={[4.4, 0.026, 12, 120]} />
        <meshStandardMaterial color={accent} metalness={0.7} roughness={0.36} transparent opacity={0.5} />
      </mesh>
      <mesh ref={innerRing} position={[0, 0.2, -1.05]}>
        <torusGeometry args={[3, 0.016, 10, 100]} />
        <meshStandardMaterial color="#e9e2d2" metalness={0.5} roughness={0.45} transparent opacity={0.22} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.022} color={accent} transparent opacity={0.42} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  )
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.34} />
      <directionalLight position={[4, 7, 6]} intensity={2.1} color="#fff3d2" />
      <pointLight position={[-5, 1, 3]} intensity={6} color="#d8b04a" />
      <pointLight position={[5, -3, 4]} intensity={3.5} color="#8a3b2e" />
      <pointLight position={[0, 5, -4]} intensity={2.4} color="#1c4a38" />
    </>
  )
}

interface SceneProps {
  reduced: boolean
  accent: string
}

function LegacySceneCanvas({ reduced, accent }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8.4], fov: 36 }}
      frameloop={reduced ? 'demand' : 'always'}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
      style={{ background: 'transparent' }}
    >
      <SceneLights />
      <LegacyNumber accent={accent} />
      <fog attach="fog" args={['#07090b', 11, 20]} />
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
      return (
        <div className="legacy-fallback" aria-label="Static CR7 emblem">
          <span>7</span>
        </div>
      )
    }
    return this.props.children
  }
}

/**
 * A secondary signature, never the hero subject. The canvas does not run until
 * it is on screen, and reduced-motion users get a static frame plus the fallback.
 */
export function LegacyScene({ accent = '#d8b04a' }: { accent?: string }) {
  const reduced = useReducedMotion() ?? false
  const holder = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = holder.current
    if (!node || !('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setVisible(entry.isIntersecting)
      },
      { threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={holder} className="legacy-scene">
      <div className="legacy-scene__halo" aria-hidden="true" />
      {visible ? (
        <SceneErrorBoundary>
          <LegacySceneCanvas reduced={reduced} accent={accent} />
        </SceneErrorBoundary>
      ) : (
        <div className="legacy-fallback" aria-hidden="true">
          <span>7</span>
        </div>
      )}
    </div>
  )
}
