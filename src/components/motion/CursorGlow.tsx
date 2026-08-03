import { useEffect, useRef } from 'react'
import { useReducedMotion } from './reducedMotionContext'

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || matchMedia('(pointer: coarse)').matches) return
    const move = (event: PointerEvent) => {
      glowRef.current?.style.setProperty('--cursor-x', `${event.clientX}px`)
      glowRef.current?.style.setProperty('--cursor-y', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced])
  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
}
