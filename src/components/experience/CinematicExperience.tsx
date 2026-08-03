import { useEffect, useRef } from 'react'
import styles from './CinematicExperience.module.css'

const stars = Array.from({ length: 34 }, (_, index) => ({
  left: `${(index * 37) % 97}%`, top: `${(index * 61) % 93}%`, delay: `${(index % 9) * -.47}s`, size: `${1 + index % 3}px`,
}))

export function CinematicExperience() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef(0)
  const targetRef = useRef({ x: -40, y: -40, tx: -40, ty: -40 })

  useEffect(() => {
    const target = targetRef.current
    const move = (event: PointerEvent) => { target.tx = event.clientX; target.ty = event.clientY }
    const hover = (event: PointerEvent) => { const active = Boolean((event.target as HTMLElement | null)?.closest('a,button,.stack-layer,.interface-window,.hub-node')); cursorRef.current?.classList.toggle(styles.active, active); trailRef.current?.classList.toggle(styles.active, active) }
    const render = () => {
      target.x += (target.tx - target.x) * .22; target.y += (target.ty - target.y) * .22
      cursorRef.current?.style.setProperty('transform', `translate3d(${target.tx}px,${target.ty}px,0)`)
      trailRef.current?.style.setProperty('transform', `translate3d(${target.x}px,${target.y}px,0)`)
      document.documentElement.style.setProperty('--journey-depth', `${Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))}`)
      frameRef.current = requestAnimationFrame(render)
    }
    addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerover', hover, { passive: true }); frameRef.current = requestAnimationFrame(render)
    return () => { removeEventListener('pointermove', move); document.removeEventListener('pointerover', hover); cancelAnimationFrame(frameRef.current); document.documentElement.style.removeProperty('--journey-depth') }
  }, [])

  return <div className={styles.experience} aria-hidden="true">
    <div className={styles.stars}>{stars.map((star, index) => <i key={index} style={{ left: star.left, top: star.top, width: star.size, height: star.size, animationDelay: star.delay }} />)}</div>
    <div className={styles.nebula} /><div className={styles.scan} />
    <div ref={trailRef} className={styles.trail} />
    <div ref={cursorRef} className={styles.cursor} />
  </div>
}
