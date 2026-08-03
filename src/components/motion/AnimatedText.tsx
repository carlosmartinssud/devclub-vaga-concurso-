import { m } from 'framer-motion'
import { useReducedMotion } from './reducedMotionContext'

interface AnimatedTextProps { children: string; className?: string; as?: 'h1' | 'h2' | 'p' }
export function AnimatedText({ children, className, as = 'h2' }: AnimatedTextProps) {
  const reduced = useReducedMotion()
  const Component = m[as]
  return <Component className={className} initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }}>{children}</Component>
}
