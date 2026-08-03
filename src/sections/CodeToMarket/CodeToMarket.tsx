import { useEffect, useRef } from 'react'
import { BriefcaseBusiness, Code2, Globe2, Layers3, MonitorUp, Rocket, Server, Terminal } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../components/motion/reducedMotionContext'
import styles from './CodeToMarket.module.css'

const mentorPortraits: Record<string, { src: string; accent: string }> = {
  'Primeiro Hello World': { src: '/media/timeline/mentor-hello-world.png', accent: '#67e8f9' },
  'Primeira Landing Page': { src: '/media/timeline/mentor-landing-page.png', accent: '#67e8f9' },
  'Primeira API': { src: '/media/timeline/mentor-api.png', accent: '#67e8f9' },
  'Primeiro Projeto Full Stack': { src: '/media/timeline/mentor-full-stack.png', accent: '#22d3ee' },
  Deploy: { src: '/media/timeline/mentor-deploy.png', accent: '#a855f7' },
  'Primeira Entrevista': { src: '/media/timeline/mentor-interview.png', accent: '#f59e0b' },
  'Primeiro Emprego': { src: '/media/timeline/mentor-career.png', accent: '#39ff88' },
  'Carreira Internacional': { src: '/media/timeline/mentor-international-career.png', accent: '#67e8f9' },
}

function DeployRocket() {
  return <svg className={styles.deployRocket} viewBox="0 0 32 32" aria-hidden="true">
    <path className={styles.rocketBody} d="M18.1 5.1c3.2-2.5 6.9-2.2 8.8-1.8.4 1.9.7 5.6-1.8 8.8l-7.4 9.3-7.8-7.8 8.2-8.5Z" />
    <path className={styles.rocketWindow} d="M19.9 8.1a2.8 2.8 0 1 1 4 4 2.8 2.8 0 0 1-4-4Z" />
    <path className={styles.rocketFin} d="m10.8 12.7-5.2 1.1-3.1 4.6 8.6-.4m8.2 3.2-1.1 5.2-4.6 3.1.4-8.6" />
    <path className={styles.rocketFlame} d="M8.8 20.1c-2.7.5-4.7 2.4-5.4 5.4 3-.7 4.9-2.7 5.4-5.4Z" />
  </svg>
}

const milestones = [
  ['01', 'Primeiro Hello World', Terminal], ['02', 'Primeira Landing Page', Code2], ['03', 'Primeira API', Server], ['04', 'Primeiro Projeto Full Stack', Layers3],
  ['05', 'Deploy', Rocket], ['06', 'Primeira Entrevista', MonitorUp], ['07', 'Primeiro Emprego', BriefcaseBusiness], ['08', 'Carreira Internacional', Globe2],
] as const

export function CodeToMarket() {
  const rootRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (!rootRef.current) return
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle(styles.visible, entry.isIntersecting)), { threshold: .38 })
    rootRef.current.querySelectorAll('[data-milestone]').forEach(element => observer.observe(element))
    if (reduced) return () => observer.disconnect()
    const context = gsap.context(() => {
      gsap.fromTo(`.${styles.energy}`, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: rootRef.current, start: 'top 70%', end: 'bottom 70%', scrub: 1 } })
      gsap.fromTo(`.${styles.camera}`, { yPercent: -8, rotate: -4 }, { yPercent: 8, rotate: 4, ease: 'none', scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.4 } })
    }, rootRef)
    return () => { observer.disconnect(); context.revert() }
  }, [reduced])
  return <section ref={rootRef} className={styles.section} aria-labelledby="market-title">
    <div className={styles.camera} aria-hidden="true"><i /><i /><i /></div>
    <header><p>DA PRIMEIRA LINHA AO MUNDO</p><h2 id="market-title">Do código<br /><span>ao mercado.</span></h2><strong>Cada etapa deixa um sinal. Juntas, elas constroem uma carreira.</strong></header>
    <div className={styles.timeline}><div className={styles.rail} aria-hidden="true"><i className={styles.energy} /></div>{milestones.map(([number, title, Icon], index) => {
      const portrait = mentorPortraits[title]
      return <article key={title} data-milestone className={styles.milestone} style={{ '--step': index, '--accent': portrait?.accent ?? '#67e8f9' } as React.CSSProperties}>
        <span>{number}</span><div className={portrait ? styles.featuredCard : undefined}>
          {title === 'Deploy' ? <DeployRocket /> : <Icon aria-hidden="true" />}
          <h3>{title}</h3>
          {portrait && <img className={styles.mentorPortrait} src={portrait.src} alt="" loading="lazy" />}
          <i />
        </div>
      </article>
    })}</div>
  </section>
}
