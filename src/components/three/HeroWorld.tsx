import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, Sparkles } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, SRGBColorSpace, type Group, type Mesh } from 'three'
import { useReducedMotion } from '../motion/reducedMotionContext'
import { technologyIcons, type TechnologyIcon } from '../../data/technologies'

function createIconTexture(technology: TechnologyIcon) {
  const canvas = document.createElement('canvas')
  canvas.width = 192
  canvas.height = 192
  const context = canvas.getContext('2d')
  if (!context) return new CanvasTexture(canvas)
  const gradient = context.createRadialGradient(96, 82, 4, 96, 96, 88)
  gradient.addColorStop(0, `${technology.color}33`)
  gradient.addColorStop(1, '#02040a00')
  context.fillStyle = gradient
  context.fillRect(0, 0, 192, 192)
  context.shadowColor = technology.color
  context.shadowBlur = 13
  context.strokeStyle = technology.color
  context.lineWidth = 5
  context.beginPath()
  if (technology.id === 'react') {
    for (let angle = 0; angle < 3; angle += 1) {
      context.save(); context.translate(96, 96); context.rotate(angle * Math.PI / 3); context.scale(1, .42); context.arc(0, 0, 55, 0, Math.PI * 2); context.restore()
    }
    context.stroke(); context.beginPath(); context.arc(96, 96, 7, 0, Math.PI * 2); context.fillStyle = technology.color; context.fill()
  } else {
    context.textAlign = 'center'; context.textBaseline = 'middle'
    context.font = `800 ${technology.mark.length > 2 ? 48 : 68}px Inter, Arial, sans-serif`
    if (technology.secondary) {
      const textGradient = context.createLinearGradient(54, 54, 138, 138)
      textGradient.addColorStop(0, technology.color); textGradient.addColorStop(.58, technology.color); textGradient.addColorStop(.6, technology.secondary); textGradient.addColorStop(1, technology.secondary)
      context.fillStyle = textGradient
    } else context.fillStyle = technology.color
    context.fillText(technology.mark, 96, 99)
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function TechnologyCube({ position, technology, frameColor }: { position: [number, number, number]; technology: TechnologyIcon; frameColor: string }) {
  const texture = useMemo(() => createIconTexture(technology), [technology])
  useEffect(() => () => texture.dispose(), [texture])
  return <group position={position}>
    <mesh><boxGeometry args={[.13, .13, .13]} /><meshBasicMaterial color={frameColor} wireframe /></mesh>
    <sprite scale={[.105, .105, 1]}><spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} /></sprite>
  </group>
}

function LivingMachine() {
  const root = useRef<Group>(null)
  const core = useRef<Mesh>(null)
  const reduced = useReducedMotion()
  const connections = useMemo(() => Array.from({ length: 14 }, (_, index) => {
    const a = index / 14 * Math.PI * 2
    const b = a + .8 + (index % 3) * .18
    return [[Math.cos(a) * 1.8, Math.sin(a) * 1.35, Math.sin(a * 2) * .45] as [number, number, number], [Math.cos(b) * 2.65, Math.sin(b) * 1.9, Math.cos(b * 2) * .7] as [number, number, number]]
  }), [])
  useFrame(({ clock, pointer }, delta) => {
    if (!root.current || !core.current || reduced) return
    root.current.rotation.y += ((pointer.x * .32) - root.current.rotation.y) * .025
    root.current.rotation.x += ((-pointer.y * .18) - root.current.rotation.x) * .025
    root.current.rotation.z += delta * .025
    core.current.rotation.x += delta * .18; core.current.rotation.y += delta * .24
    const breathe = 1 + Math.sin(clock.elapsedTime * .8) * .035
    root.current.scale.setScalar(breathe)
  })
  return <group ref={root}>
    <Float speed={reduced ? 0 : .65} floatIntensity={.35} rotationIntensity={.08}>
      <mesh ref={core}><icosahedronGeometry args={[1.05, 2]} /><meshPhysicalMaterial color="#061923" emissive="#0891b2" emissiveIntensity={.38} wireframe transparent opacity={.58} roughness={.2} metalness={.85} /></mesh>
      <mesh rotation={[.8, .2, .5]}><torusGeometry args={[1.55, .025, 8, 110]} /><meshBasicMaterial color="#67e8f9" transparent opacity={.38} /></mesh>
      <mesh rotation={[-.4, .8, -.2]}><torusGeometry args={[2.05, .018, 8, 110]} /><meshBasicMaterial color="#818cf8" transparent opacity={.25} /></mesh>
      {connections.map((points, index) => <Line key={index} points={points} color={index % 3 ? '#22d3ee' : '#8b5cf6'} transparent opacity={.22} lineWidth={.5} />)}
      {connections.slice(0, 7).map((line, index) => <TechnologyCube key={technologyIcons[index].id} position={line[1]} technology={technologyIcons[index]} frameColor={index % 2 ? '#67e8f9' : '#818cf8'} />)}
    </Float>
    <Sparkles count={reduced ? 22 : 115} scale={[7, 5, 5]} speed={reduced ? 0 : .24} size={2.1} color="#d5fbff" opacity={.6} />
  </group>
}

export function HeroWorld() {
  return <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}><ambientLight intensity={.15} /><pointLight position={[2, 2, 3]} color="#22d3ee" intensity={9} distance={8} /><LivingMachine /></Canvas>
}
