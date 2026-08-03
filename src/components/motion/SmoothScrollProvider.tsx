import Lenis from 'lenis'
import { useEffect, type PropsWithChildren } from 'react'
import { useReducedMotion } from './reducedMotionContext'

export function SmoothScrollProvider({ children }: PropsWithChildren) {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ duration: 1.05, anchors: true })
    let frame = 0
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf) }
    frame = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(frame); lenis.destroy() }
  }, [reduced])
  return children
}
