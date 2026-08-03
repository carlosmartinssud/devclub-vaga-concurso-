import type { PropsWithChildren } from 'react'
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference'
import { ReducedMotionContext } from './reducedMotionContext'

export function ReducedMotionProvider({ children }: PropsWithChildren) {
  const reduced = useReducedMotionPreference()
  return <ReducedMotionContext.Provider value={reduced}>{children}</ReducedMotionContext.Provider>
}
