import { useEffect, useRef } from 'react'
import styles from './PremiumInteractions.module.css'

const buttonSelector = 'button,a[href],.physical-button,.founder-cta'
const technologySelector = '.tech-glass,.hub-node,.stack-layer'

export function PremiumInteractions() {
  const layerRef = useRef<HTMLDivElement>(null)
  const sheenRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    const sheen = sheenRef.current
    if (!layer || !sheen || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const burst = (x: number, y: number, color: string, count: number) => {
      for (let index = 0; index < count; index += 1) {
        const particle = document.createElement('i')
        particle.className = styles.particle
        particle.style.setProperty('--x', `${x}px`); particle.style.setProperty('--y', `${y}px`)
        particle.style.setProperty('--dx', `${Math.cos(index / count * Math.PI * 2) * (22 + index % 3 * 7)}px`)
        particle.style.setProperty('--dy', `${Math.sin(index / count * Math.PI * 2) * (22 + index % 3 * 7)}px`)
        particle.style.setProperty('--particle-color', color)
        particle.addEventListener('animationend', () => particle.remove(), { once: true }); layer.appendChild(particle)
      }
    }
    const move = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest(buttonSelector)
      if (!target) { sheen.style.opacity = '0'; return }
      const rect = target.getBoundingClientRect(); sheen.style.opacity = '1'; sheen.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`; sheen.style.width = `${Math.min(110, rect.width * .55)}px`
    }
    const over = (event: PointerEvent) => {
      const tech = (event.target as HTMLElement | null)?.closest(technologySelector)
      if (!tech || (event.relatedTarget as Node | null) && tech.contains(event.relatedTarget as Node)) return
      const rect = tech.getBoundingClientRect(); burst(rect.left + rect.width / 2, rect.top + rect.height / 2, '#67e8f9', 5)
    }
    const down = (event: PointerEvent) => {
      if (!(event.target as HTMLElement | null)?.closest(buttonSelector)) return
      const pulse = document.createElement('b'); pulse.className = styles.pulse; pulse.style.left = `${event.clientX}px`; pulse.style.top = `${event.clientY}px`; pulse.addEventListener('animationend', () => pulse.remove(), { once: true }); layer.appendChild(pulse); burst(event.clientX, event.clientY, '#a78bfa', 7)
    }
    document.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerover', over, { passive: true }); document.addEventListener('pointerdown', down, { passive: true })
    return () => { document.removeEventListener('pointermove', move); document.removeEventListener('pointerover', over); document.removeEventListener('pointerdown', down) }
  }, [])

  return <div ref={layerRef} className={styles.layer} aria-hidden="true"><div ref={sheenRef} className={styles.sheen} /></div>
}
