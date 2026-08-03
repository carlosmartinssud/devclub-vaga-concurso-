import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import type { PropsWithChildren } from 'react'
import { useReducedMotion } from './reducedMotionContext'

export function MotionProvider({ children }: PropsWithChildren) {
  const reduced = useReducedMotion()
  return <MotionConfig reducedMotion={reduced ? 'always' : 'never'} transition={{ duration: .5, ease: [0.22, 1, 0.36, 1] }}><LazyMotion features={domAnimation}>{children}</LazyMotion></MotionConfig>
}
