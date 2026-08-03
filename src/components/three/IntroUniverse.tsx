import { Canvas, useFrame } from '@react-three/fiber'
import { Line, Sparkles } from '@react-three/drei'
import { AdditiveBlending, Color, type Group, type Points } from 'three'
import { useMemo, useRef } from 'react'
import { useReducedMotion } from '../motion/reducedMotionContext'

const noise = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

function Vortex({ exploding }: { exploding: boolean }) {
  const group = useRef<Group>(null)
  const cloud = useRef<Points>(null)
  const reduced = useReducedMotion()
  const positions = useMemo(() => {
    const count = reduced ? 380 : 1500
    const values = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const progress = index / count
      const arm = index % 5
      const angle = progress * Math.PI * 14 + arm * Math.PI * .4
      const radius = .15 + progress * 3.7 + (noise(index + 1) - .5) * .25
      values[index * 3] = Math.cos(angle) * radius
      values[index * 3 + 1] = (noise(index + 101) - .5) * (.18 + progress * .7)
      values[index * 3 + 2] = Math.sin(angle) * radius
    }
    return values
  }, [reduced])
  const nodeLines = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const angle = index / 7 * Math.PI * 2
    return [[Math.cos(angle) * 1.55, Math.sin(angle) * 1.2, 0] as [number, number, number], [Math.cos(angle + .7) * 1.55, Math.sin(angle + .7) * 1.2, .2] as [number, number, number]]
  }), [])
  useFrame(({ clock, pointer, camera }, delta) => {
    if (!group.current || !cloud.current) return
    const speed = reduced ? 0 : delta
    group.current.rotation.y += speed * (exploding ? 3.8 : .16)
    group.current.rotation.z += speed * .08
    group.current.rotation.x += ((-pointer.y * .12) - group.current.rotation.x) * .025
    group.current.rotation.y += ((pointer.x * .12) - group.current.rotation.y) * .006
    const scale = exploding ? Math.min(5, group.current.scale.x + delta * 5) : 1 + Math.sin(clock.elapsedTime * 1.4) * .025
    group.current.scale.setScalar(scale)
    camera.position.z += ((exploding ? 1.1 : 6.2) - camera.position.z) * (exploding ? .06 : .015)
  })
  return <group ref={group}>
    <points ref={cloud} rotation={[.22, 0, 0]}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry><pointsMaterial color={new Color('#59e5ff')} size={.027} sizeAttenuation transparent opacity={.82} blending={AdditiveBlending} depthWrite={false} /></points>
    <group rotation={[0, 0, Math.PI / 4]}>{nodeLines.map((points, index) => <Line key={index} points={points} color={index % 2 ? '#3b82f6' : '#8b5cf6'} transparent opacity={.35} lineWidth={.55} />)}<mesh><octahedronGeometry args={[1.25, 1]} /><meshBasicMaterial color="#48dff7" wireframe transparent opacity={.2} /></mesh><mesh rotation={[.4, .4, 0]}><icosahedronGeometry args={[.82, 1]} /><meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={.28} /></mesh></group>
    <Sparkles count={reduced ? 25 : 100} scale={8} speed={reduced ? 0 : .45} size={2.6} color="#b6f5ff" />
  </group>
}

export function IntroUniverse({ exploding }: { exploding: boolean }) {
  return <Canvas dpr={[1, 1.45]} camera={{ position: [0, .1, 6.2], fov: 48 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}><fog attach="fog" args={['#010104', 5, 12]} /><Vortex exploding={exploding} /></Canvas>
}
