import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChartSpline } from 'lucide-react'
import styles from './AILaboratory.module.css'

const labs = [
  { badge: 'AGENTES', title: 'Agentes Inteligentes', description: 'Crie sistemas autônomos que interpretam contextos, tomam decisões e executam tarefas.', icon: '🤖', image: '/media/ai-laboratory/agents.png', color: '#1ddcff' },
  { badge: 'PROMPTS', title: 'Prompt Engineering', description: 'Estruture instruções precisas e transforme intenção em respostas extraordinárias.', icon: '🧠', image: '/media/ai-laboratory/prompts.png', color: '#a855f7' },
  { badge: 'CÓDIGO', title: 'Claude Code', description: 'Acelere análise, refatoração e construção de software com assistência contextual.', icon: '💻', image: '/media/ai-laboratory/claude-code.png', color: '#22e58a' },
  { badge: 'AUTOMAÇÃO', title: 'Automações', description: 'Conecte processos, ferramentas e decisões em fluxos inteligentes e contínuos.', icon: '🦾', image: '/media/ai-laboratory/automations.png', color: '#ff852e' },
  { badge: 'APIs', title: 'APIs de IA', description: 'Integre modelos avançados a produtos, serviços e experiências digitais.', icon: '🔌', image: '/media/ai-laboratory/apis.png', color: '#2788ff' },
  { badge: 'CHAT IA', title: 'Chat IA', description: 'Construa conversas úteis, naturais e orientadas a objetivos reais.', icon: '💬', image: '/media/ai-laboratory/chat.png', color: '#f02cbf' },
  { badge: 'MODELOS', title: 'Machine Learning', description: 'Desenvolva modelos capazes de aprender padrões e apoiar decisões.', icon: '🧬', image: '/media/ai-laboratory/machine-learning.png', color: '#8b5cf6' },
  { badge: 'DADOS', title: 'Dados Inteligentes', description: 'Transforme dados complexos em conhecimento acionável e novas possibilidades.', icon: '📊', image: '/media/ai-laboratory/smart-data.png', color: '#19d7c1' },
] as const

function HolographicBrain() {
  return <div className={styles.brain} aria-hidden="true">
    <svg viewBox="0 0 520 430" role="presentation">
      <defs><linearGradient id="ai-brain-gradient" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#22d3ee" /><stop offset=".5" stopColor="#6366f1" /><stop offset="1" stopColor="#ec4899" /></linearGradient><filter id="ai-brain-glow"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
      <g fill="none" stroke="url(#ai-brain-gradient)" strokeLinecap="round" strokeLinejoin="round" filter="url(#ai-brain-glow)">
        <path d="M258 338c-20 18-55 17-68-6-30 9-59-12-58-43-32-7-43-45-23-69-19-31 1-70 37-72-2-35 34-60 64-44 13-27 49-32 68-10 25-19 61-5 64 27 36-4 61 28 51 60 32 10 42 51 17 76 18 28-1 64-34 67-1 31-31 53-61 42-13 22-47 24-68 7Z" strokeWidth="3" />
        <path d="M259 102v237M211 106c18 17 17 41 2 56m65-68c-18 18-20 43-3 62M146 151c26 4 42 21 44 48m151-77c-23 9-35 30-31 55M111 222c27-8 52 4 62 28m210-62c-29-3-49 14-54 42M133 290c28-8 52 2 64 24m157-42c-28-6-52 9-62 34M179 177c16 7 24 24 21 41m116-47c-17 8-24 26-19 43M190 256c17-5 35 4 42 20m96-36c-19-4-36 8-41 25" strokeWidth="2" opacity=".76" />
        <g strokeWidth="1.4" opacity=".52"><circle cx="211" cy="106" r="5" /><circle cx="146" cy="151" r="5" /><circle cx="111" cy="222" r="5" /><circle cx="133" cy="290" r="5" /><circle cx="342" cy="121" r="5" /><circle cx="383" cy="188" r="5" /><circle cx="354" cy="272" r="5" /><circle cx="259" cy="339" r="5" /></g>
      </g>
    </svg>
    <i /><i /><i /><i />
    <div className={styles.orbitParticles}><b /><b /><b /><b /><b /><b /></div>
    <div className={styles.brainBeam}><i /><i /><i /><i /></div>
  </div>
}

export function AILaboratory() {
  const rootRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  useEffect(() => { const timer = window.setInterval(() => setActive(value => (value * 5 + 3) % labs.length), 4200); return () => clearInterval(timer) }, [])
  const move = (event: React.PointerEvent<HTMLElement>) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--lab-x', `${(event.clientX - rect.left) / rect.width * 100}%`); event.currentTarget.style.setProperty('--lab-y', `${(event.clientY - rect.top) / rect.height * 100}%`); event.currentTarget.style.setProperty('--brain-rx', `${((event.clientY - rect.top) / rect.height - .5) * -5}deg`); event.currentTarget.style.setProperty('--brain-ry', `${((event.clientX - rect.left) / rect.width - .5) * 7}deg`) }
  const tilt = (event: React.PointerEvent<HTMLElement>) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty('--rx', `${((event.clientY - rect.top) / rect.height - .5) * -6}deg`); event.currentTarget.style.setProperty('--ry', `${((event.clientX - rect.left) / rect.width - .5) * 6}deg`) }
  const reset = (event: React.PointerEvent<HTMLElement>) => { event.currentTarget.style.setProperty('--rx', '0deg'); event.currentTarget.style.setProperty('--ry', '0deg') }
  return <section ref={rootRef} className={styles.section} aria-labelledby="ai-lab-title" onPointerMove={move}>
    <div className={styles.background} aria-hidden="true"><i /><i /><i /></div>
    <header className={styles.header}><p><span /> LABORATÓRIO DE INTELIGÊNCIA ARTIFICIAL</p><h2 id="ai-lab-title">INTELIGÊNCIA ARTIFICIAL</h2><strong>Ferramentas que multiplicam o seu potencial.</strong><div>Domine agentes inteligentes, automações, engenharia de prompts, modelos de IA, APIs modernas e ferramentas que estão transformando o mercado.</div></header>
    <div className={styles.network}>
      <svg viewBox="0 0 100 52" preserveAspectRatio="none" aria-hidden="true">{labs.map((_, index) => <path key={index} className={index === active ? styles.activePath : ''} d={`M50 4 C50 24 ${index % 4 * 25 + 12.5} 20 ${index % 4 * 25 + 12.5} ${index < 4 ? 30 : 49}`} />)}</svg>
      <HolographicBrain />
    </div>
    <div className={styles.cards}>{labs.map(({ badge, title, description, icon, image, color }, index) => <article key={title} className={`${styles.card} ${active === index ? styles.energized : ''}`} style={{ '--card-color': color } as React.CSSProperties} onPointerMove={tilt} onPointerLeave={reset}><div className={styles.cardHead}><span>{badge}</span><i /></div><div className={styles.icon} aria-hidden="true"><span>{icon}</span><b /></div><img className={styles.cardImage} src={image} alt="" loading="lazy" /><h3>{title}</h3><p>{description}</p><button type="button" aria-label={`Explorar ${title}`}><ArrowRight aria-hidden="true" /></button><em aria-hidden="true" /><div className={styles.cardParticles} aria-hidden="true"><i /><i /><i /><i /></div></article>)}</div>
    <div className={styles.cta}><div><ChartSpline aria-hidden="true" /><span><strong>Pronto para construir o futuro?</strong><small>Aprenda IA na prática, desenvolva projetos reais e domine as tecnologias que estão transformando o mercado.</small></span></div><a href="#formacoes">Explorar formações <ArrowRight aria-hidden="true" /></a></div>
  </section>
}
