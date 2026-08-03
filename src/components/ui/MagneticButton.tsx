import { ArrowUpRight } from 'lucide-react'
import { useRef, type MouseEvent } from 'react'
import { useReducedMotion } from '../motion/reducedMotionContext'

interface MagneticButtonProps { href: string; children: string; variant?: 'primary' | 'ghost' }
export function MagneticButton({ href, children, variant = 'primary' }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduced = useReducedMotion()
  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * .12}px, ${(event.clientY - rect.top - rect.height / 2) * .12}px)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }
  return <a ref={ref} href={href} onMouseMove={move} onMouseLeave={reset} className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-[transform,background-color] duration-200 ${variant === 'primary' ? 'bg-white text-ink hover:bg-cyan' : 'border border-white/15 text-white hover:bg-white/10'}`}>{children}<ArrowUpRight size={17} aria-hidden="true" /></a>
}
