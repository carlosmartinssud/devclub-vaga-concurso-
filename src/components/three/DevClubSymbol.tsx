import { Float, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { Group } from 'three'
import { AdditiveBlending, Color } from 'three'
import { useReducedMotion } from '../motion/reducedMotionContext'

function SymbolCore() {
  const group = useRef<Group>(null)
  const reduced = useReducedMotion()
  const positions = useMemo(() => {
    const points = new Float32Array(720 * 3)
    for (let index = 0; index < 720; index += 1) {
      const angle = (index / 720) * Math.PI * 2
      const band = index % 2 === 0 ? 1 : -1
      const radius = 2.05 + Math.sin(angle * 6) * .08
      points[index * 3] = Math.cos(angle) * radius
      points[index * 3 + 1] = Math.sin(angle) * radius
      points[index * 3 + 2] = band * .28 + Math.sin(angle * 3) * .18
    }
    return points
  }, [])
  useFrame(({ clock, pointer }) => {
    if (!group.current || reduced) return
    group.current.rotation.y += (pointer.x * .28 - group.current.rotation.y) * .035
    group.current.rotation.x += (-pointer.y * .18 - group.current.rotation.x) * .035
    group.current.rotation.z = clock.elapsedTime * .035
    const pulse = 1 + Math.sin(clock.elapsedTime * 1.7) * .018
    group.current.scale.setScalar(pulse)
  })
  return <group ref={group}>
    <Float speed={reduced ? 0 : 1.2} rotationIntensity={.18} floatIntensity={.28}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial color={new Color('#67e8f9')} size={.035} transparent opacity={.92} blending={AdditiveBlending} depthWrite={false} />
      </points>
      <mesh rotation={[0, 0, Math.PI / 4]}><torusGeometry args={[1.35, .055, 12, 120]} /><meshBasicMaterial color="#7c3aed" transparent opacity={.42} wireframe /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusKnotGeometry args={[.72, .035, 150, 8, 2, 3]} /><meshBasicMaterial color="#22d3ee" transparent opacity={.72} /></mesh>
      <mesh position={[-.48, 0, .12]} rotation={[0, 0, -.18]}><boxGeometry args={[.16, 1.45, .14]} /><meshBasicMaterial color="#f8fafc" /></mesh>
      <mesh position={[.48, 0, .12]} rotation={[0, 0, .18]}><boxGeometry args={[.16, 1.45, .14]} /><meshBasicMaterial color="#f8fafc" /></mesh>
    </Float>
    <Sparkles count={reduced ? 18 : 70} scale={5.8} size={2.2} speed={reduced ? 0 : .28} color="#67e8f9" opacity={.75} />
  </group>
}

export function DevClubSymbol() {
  return <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 6], fov: 42 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}><SymbolCore /></Canvas>
}
