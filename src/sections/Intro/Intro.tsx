import { lazy, Suspense, useEffect, useState } from 'react'
import { m } from 'framer-motion'
import { RippleButton } from '../../components/ui/RippleButton'
import { useReducedMotion } from '../../components/motion/reducedMotionContext'

const IntroUniverse = lazy(() => import('../../components/three/IntroUniverse').then(module => ({ default: module.IntroUniverse })))
const codeWords = ['React', 'Node', 'TypeScript', 'JavaScript', 'Python', 'Docker', 'Git', 'APIs']

export function Intro({ onEnter }: { onEnter: () => void }) {
  const reduced = useReducedMotion()
  const [phase, setPhase] = useState<'black' | 'vortex' | 'message' | 'ready' | 'exit'>('black')
  useEffect(() => {
    const factor = reduced ? .15 : 1
    const timers = [
      window.setTimeout(() => setPhase('vortex'), 3000 * factor),
      window.setTimeout(() => setPhase('message'), 6700 * factor),
      window.setTimeout(() => setPhase('ready'), 8800 * factor),
    ]
    return () => timers.forEach(clearTimeout)
  }, [reduced])
  const enter = () => { setPhase('exit'); window.setTimeout(onEnter, reduced ? 150 : 1450) }
  const visible = phase !== 'black'
  return <m.div className={`studio-intro phase-${phase}`} exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="Introdução DevClub">
    {visible && <Suspense fallback={null}><div className="intro-universe"><IntroUniverse exploding={phase === 'exit'} /></div></Suspense>}
    {phase !== 'black' && phase !== 'exit' && <div className="code-stream" aria-hidden="true">{codeWords.map((word, index) => <span key={word} style={{ '--word-index': index } as React.CSSProperties}>{word}</span>)}</div>}
    <div className="intro-origin" aria-hidden="true" />
    {(phase === 'message' || phase === 'ready') && <m.h1 className="intro-statement" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><span>Todo grande programador</span><strong>começou exatamente aqui.</strong></m.h1>}
    {phase === 'ready' && <m.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="intro-action"><RippleButton onClick={enter} className="physical-button">Entrar no DevClub <i aria-hidden="true">↗</i></RippleButton><button type="button" onClick={enter} className="intro-skip">Pular experiência</button></m.div>}
    <p className="sr-only" aria-live="polite">{phase === 'black' ? 'Preparando experiência' : phase === 'ready' ? 'Introdução pronta. Pressione entrar no DevClub.' : 'Construindo universo DevClub'}</p>
    {phase === 'exit' && <div className="energy-wave" aria-hidden="true" />}
  </m.div>
}
