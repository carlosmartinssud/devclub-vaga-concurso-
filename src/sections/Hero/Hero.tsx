import { lazy, Suspense, useEffect, useRef } from 'react'
import { m } from 'framer-motion'
import { ArrowDown, BadgeCheck } from 'lucide-react'
import { MagneticButton } from '../../components/ui/MagneticButton'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../components/motion/reducedMotionContext'

const HeroWorld = lazy(() => import('../../components/three/HeroWorld').then(module => ({ default: module.HeroWorld })))

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const worldRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || !sectionRef.current) return
    const context = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1.2, pin: false } })
        .to('[data-scene-copy]', { scale: .78, opacity: .12, yPercent: -32, ease: 'none' }, 0)
        .to(worldRef.current, { scale: 2.15, rotation: 8, xPercent: -18, ease: 'none' }, 0)
        .to('.scene-fog', { opacity: .9, scale: 1.5, ease: 'none' }, 0)
    }, sectionRef)
    return () => context.revert()
  }, [reduced])
  return <section ref={sectionRef} id="inicio" aria-labelledby="hero-title" className="scene-hero">
    <div className="scene-grid" aria-hidden="true" /><div className="scene-fog" aria-hidden="true" />
    <div ref={worldRef} className="scene-world" aria-hidden="true"><Suspense fallback={<div className="world-loader" />}><HeroWorld /></Suspense></div>
    <div className="hologram hologram-a" aria-hidden="true"><span>DEV / 01</span><b>BUILDING FUTURE</b><i /></div>
    <div className="hologram hologram-b" aria-hidden="true"><span>SYSTEM STATUS</span><b>READY</b><i /></div>
    <div data-scene-copy className="scene-copy">
      <m.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .2 }} className="scene-kicker"><i />O ponto de partida da sua carreira</m.p>
      <h1 id="hero-title"><span>Aprenda <em>tecnologia</em></span><span>com quem</span><span>vive</span><span><em>tecnologia.</em></span></h1>
      <m.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .65 }} className="scene-subtitle">Do primeiro código até aplicações completas, o DevClub reúne formações, projetos práticos, mentorias e uma comunidade preparada para acelerar sua evolução como desenvolvedor.</m.p>
      <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8 }} className="scene-actions"><MagneticButton href="#formacoes">Começar minha jornada</MagneticButton><span><BadgeCheck size={16} />+25 mil histórias iniciadas</span></m.div>
    </div>
    <a href="#formacoes" className="scene-scroll"><span>Explore os laboratórios</span><i><ArrowDown size={15} /></i></a>
  </section>
}
