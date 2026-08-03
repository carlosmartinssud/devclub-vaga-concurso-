import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import styles from './Companies.module.css'
import marianaPhoto from './assets/mariana-souza.png'
import lucasPhoto from './assets/lucas-ferreira.png'
import camilaPhoto from './assets/camila-rodrigues.png'
import rafaelPhoto from './assets/rafael-oliveira.png'
import beatrizPhoto from './assets/beatriz-almeida.png'
import andrePhoto from './assets/andre-costa.png'
import julianaPhoto from './assets/juliana-martins.png'

const profiles = [
  { company: 'Google', mark: 'Google', color: '#4285f4', name: 'Rafael Oliveira', role: 'Engenheiro de Software', photo: rafaelPhoto, quote: 'A prática constante me ajudou a transformar conceitos em soluções e a encarar desafios técnicos com mais segurança.' },
  { company: 'Microsoft', mark: 'Microsoft', color: '#00a4ef', name: 'Beatriz Almeida', role: 'Engenheira de Cloud', photo: beatrizPhoto, quote: 'Construir projetos completos ampliou minha visão sobre tecnologia e fortaleceu minha preparação para o mercado.' },
  { company: 'Amazon', mark: 'amazon', color: '#ff9900', name: 'André Costa', role: 'Desenvolvedor Back-End', photo: andrePhoto, quote: 'Os desafios práticos foram essenciais para desenvolver autonomia e aprender a criar aplicações mais robustas.' },
  { company: 'Mercado Livre', mark: 'mercado livre', color: '#ffe600', name: 'Lucas Ferreira', role: 'Desenvolvedor Full Stack', photo: lucasPhoto, quote: 'Os projetos práticos foram fundamentais para construir meu portfólio e evoluir como desenvolvedor.' },
  { company: 'Nubank', mark: 'Nu', color: '#820ad1', name: 'Mariana Souza', role: 'Desenvolvedora Front-End', photo: marianaPhoto, quote: 'O aprendizado baseado em projetos me ajudou a desenvolver confiança e a me preparar melhor para oportunidades no mercado.' },
  { company: 'iFood', mark: 'iFood', color: '#ea1d2c', name: 'Juliana Martins', role: 'Desenvolvedora Mobile', photo: julianaPhoto, quote: 'A combinação de prática e comunidade me motivou a evoluir continuamente e buscar novos desafios profissionais.' },
  { company: 'INFINITY TECH', mark: 'INFINITY TECH', color: '#63b3ff', name: 'Camila Rodrigues', role: 'Analista de Dados', photo: camilaPhoto, quote: 'A experiência com projetos de tecnologia e dados me ajudou a desenvolver uma visão mais completa sobre soluções digitais.', website: 'infinitytech.digital' },
] as const

export function Companies() {
  const [active, setActive] = useState<(typeof profiles)[number] | null>(null)
  const [closing, setClosing] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<number | null>(null)

  const closeProfile = useCallback(() => {
    if (closeTimer.current) return
    setClosing(true)
    closeTimer.current = window.setTimeout(() => { closeTimer.current = null; setActive(null); setClosing(false) }, 260)
  }, [])

  useEffect(() => {
    if (!active) return
    const previousFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('button')?.focus())

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { closeProfile(); return }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>('button, [href], [tabindex]:not([tabindex="-1"])')]
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
      previousFocus?.focus()
    }
  }, [active, closeProfile])

  return <section id="empresas" className={styles.section} aria-labelledby="companies-title">
    <div className={styles.content}>
      <span className={styles.eyebrow}>TALENTOS DEVCLUB NO MERCADO</span>
      <h2 id="companies-title">Empresas que contratam alunos do DevClub</h2>
      <p>Conheça exemplos de trajetórias profissionais inspiradas em alunos que desenvolveram suas habilidades no DevClub.</p>
      <div className={styles.grid} aria-label="Empresas apresentadas">
        {profiles.map(profile => <button key={profile.company} type="button" className={styles.card} style={{ '--company-color': profile.color } as React.CSSProperties} onClick={() => setActive(profile)} aria-label={`Conhecer perfil demonstrativo na ${profile.company}`}>
          <strong className={styles.mark} aria-hidden="true">{profile.mark}</strong>
          <span>{profile.company}</span>
          {'website' in profile && <small>{profile.website}</small>}
          <i aria-hidden="true">Ver trajetória →</i>
        </button>)}
      </div>
    </div>

    {active && <div className={`${styles.overlay} ${closing ? styles.closing : ''}`} onMouseDown={event => { if (event.target === event.currentTarget) closeProfile() }}>
      <div ref={dialogRef} className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="profile-name" aria-describedby="profile-quote">
        <button type="button" className={styles.close} onClick={closeProfile} aria-label="Fechar perfil"><X aria-hidden="true" /></button>
        <img src={active.photo} alt={`Retrato ilustrativo do perfil fictício de ${active.name}`} />
        <div className={styles.profile}>
          <span>TRAJETÓRIA INSPIRADORA / SIMULAÇÃO</span>
          <h3 id="profile-name">{active.name}</h3>
          <strong>{active.role}</strong>
          <p className={styles.companyName}>{active.company}</p>
          <blockquote id="profile-quote">“{active.quote}”</blockquote>
          <small>Perfil fictício criado exclusivamente para demonstração deste projeto.</small>
        </div>
      </div>
    </div>}
  </section>
}
