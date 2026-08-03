import { useEffect, useRef, useState } from 'react'
import { Bot, Braces, BrainCircuit, ChartNoAxesCombined, CodeXml, Command, Cpu, GitBranch, MessagesSquare, Network, Orbit, Sparkles, Workflow, Zap } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../components/motion/reducedMotionContext'
import styles from './AICommandCenter.module.css'

const modules = [
  ['ChatGPT', MessagesSquare, '#22d3ee'], ['Claude', BrainCircuit, '#f59e0b'], ['Gemini', Sparkles, '#818cf8'], ['GitHub Copilot', GitBranch, '#60a5fa'],
  ['Cursor', CodeXml, '#e2e8f0'], ['N8N', Workflow, '#fb7185'], ['OpenAI API', Braces, '#34d399'], ['LangChain', Network, '#a3e635'],
  ['Power BI + IA', ChartNoAxesCombined, '#facc15'], ['Agentes Inteligentes', Bot, '#c084fc'], ['Automações', Zap, '#fb923c'], ['Prompt Engineering', Command, '#38bdf8'],
] as const

const cards = [
  { title: 'Agentes Inteligentes', description: 'Crie agentes de IA capazes de planejar, decidir e executar tarefas com autonomia.', level: 'Intermediário', icon: Bot, color: '#38bdf8', image: '/media/ai-command-center/agents.png' },
  { title: 'Prompt Engineering', description: 'Aprenda a construir instruções claras para obter respostas melhores e mais consistentes.', level: 'Básico', icon: Command, color: '#a855f7', image: '/media/ai-command-center/prompt-engineering.png' },
  { title: 'Claude Code', description: 'Use IA no terminal para analisar projetos, escrever código e acelerar seu desenvolvimento.', level: 'Avançado', icon: BrainCircuit, color: '#22c55e', image: '/media/ai-command-center/claude-code.png' },
  { title: 'ChatGPT', description: 'Transforme o ChatGPT em um parceiro prático para criar, pesquisar e resolver problemas.', level: 'Básico', icon: MessagesSquare, color: '#10b981', image: '/media/ai-command-center/chatgpt.png' },
  { title: 'Cursor', description: 'Desenvolva aplicações com um editor de código potencializado por inteligência artificial.', level: 'Intermediário', icon: CodeXml, color: '#3b82f6', image: '/media/ai-command-center/cursor.png' },
  { title: 'N8N', description: 'Construa fluxos visuais que conectam ferramentas, dados e modelos de inteligência artificial.', level: 'Intermediário', icon: Workflow, color: '#ef4444', image: '/media/ai-command-center/n8n.png' },
  { title: 'Automações', description: 'Automatize processos repetitivos e crie operações digitais mais rápidas e confiáveis.', level: 'Básico', icon: Zap, color: '#f59e0b', image: '/media/ai-command-center/automations.png' },
  { title: 'Machine Learning', description: 'Entenda como preparar dados, treinar modelos e transformar padrões em previsões.', level: 'Avançado', icon: Cpu, color: '#8b5cf6', image: '/media/ai-command-center/machine-learning.png' },
] as const

function ParticleCore({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const reduced = useReducedMotion()
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    let frame = 0; let rotation = 0; let width = 0; let height = 0
    const count = reduced ? 180 : matchMedia('(max-width: 700px)').matches ? 280 : 680
    const points = Array.from({ length: count }, (_, index) => {
      const y = 1 - index / (count - 1) * 2; const radius = Math.sqrt(1 - y * y); const theta = Math.PI * (3 - Math.sqrt(5)) * index
      return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius, seed: (index * 17) % 23 }
    })
    const resize = () => { const rect = canvas.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio, 1.5); width = rect.width; height = rect.height; canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); context.setTransform(dpr, 0, 0, dpr, 0, 0) }
    const move = (event: PointerEvent) => { const rect = canvas.getBoundingClientRect(); pointerRef.current.x = (event.clientX - rect.left) / rect.width * 2 - 1; pointerRef.current.y = (event.clientY - rect.top) / rect.height * 2 - 1 }
    const render = (time: number) => {
      context.clearRect(0, 0, width, height); const scale = Math.min(width, height) * (.27 + Math.sin(time * .0012) * .008); const cx = width / 2 + pointerRef.current.x * 13; const cy = height / 2 + pointerRef.current.y * 9
      rotation += reduced ? 0 : .0022
      for (const point of points) {
        const cos = Math.cos(rotation); const sin = Math.sin(rotation); const rx = point.x * cos - point.z * sin; const rz = point.x * sin + point.z * cos; const perspective = 1 + rz * .16
        const x = cx + rx * scale * perspective; const y = cy + point.y * scale * perspective; const alpha = .18 + (rz + 1) * .34; const size = .65 + (rz + 1) * .85
        context.beginPath(); context.fillStyle = point.seed % 4 === 0 ? `rgba(167,139,250,${alpha})` : `rgba(103,232,249,${alpha})`; context.shadowBlur = active ? 9 : 5; context.shadowColor = point.seed % 4 === 0 ? '#a78bfa' : '#22d3ee'; context.arc(x, y, size, 0, Math.PI * 2); context.fill()
      }
      frame = requestAnimationFrame(render)
    }
    const observer = new ResizeObserver(resize); observer.observe(canvas); canvas.addEventListener('pointermove', move, { passive: true }); resize(); frame = requestAnimationFrame(render)
    return () => { observer.disconnect(); canvas.removeEventListener('pointermove', move); cancelAnimationFrame(frame) }
  }, [active, reduced])
  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
}

export function AICommandCenter() {
  const rootRef = useRef<HTMLElement>(null)
  const [entered, setEntered] = useState(false)
  const [activeModule, setActiveModule] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(([entry]) => setEntered(entry.isIntersecting), { threshold: .18 }); observer.observe(root)
    const timer = window.setInterval(() => setActiveModule(value => (value + 1) % modules.length), reduced ? 5000 : 2400)
    const context = gsap.context(() => { if (!reduced) gsap.fromTo(`.${styles.chamber}`, { scale: .92, yPercent: 4 }, { scale: 1.035, yPercent: -2, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 1.5 } }) }, root)
    return () => { observer.disconnect(); clearInterval(timer); context.revert() }
  }, [reduced])
  return <section ref={rootRef} id="inteligencia-artificial" className={`${styles.section} ${entered ? styles.entered : ''}`} aria-labelledby="ai-title">
    <div className={styles.atmosphere} aria-hidden="true"><i /><i /><i /></div>
    <header className={styles.header}><p>AI COMMAND CENTER / 04</p><h2 id="ai-title">Inteligência Artificial não substitui desenvolvedores.<br /><span>Ela potencializa quem sabe construir.</span></h2><strong>Aprenda a criar agentes inteligentes, automatizações, integrações com APIs de IA, engenharia de prompts e soluções modernas utilizando as ferramentas que estão transformando o mercado de tecnologia.</strong></header>
    <div className={styles.chamber}>
      <svg className={styles.connections} viewBox="0 0 100 100" aria-hidden="true">{modules.map((_, index) => { const angle = index / modules.length * Math.PI * 2 - Math.PI / 2; return <line key={index} x1="50" y1="50" x2={50 + Math.cos(angle) * 42} y2={50 + Math.sin(angle) * 42} className={index === activeModule ? styles.liveLine : ''} /> })}</svg>
      <div className={styles.core}><ParticleCore active={entered} /><div className={styles.coreRings} aria-hidden="true"><i /><i /><i /></div><span><Orbit />NEURAL CORE</span></div>
      <div className={styles.modules}>{modules.map(([name, Icon, color], index) => <article key={name} className={`${styles.module} ${index === activeModule ? styles.activeModule : ''}`} style={{ '--module-color': color, '--module-index': index } as React.CSSProperties}><Icon aria-hidden="true" /><span>{name}</span><i /></article>)}</div>
    </div>
    <div className={styles.cards}>{cards.map(({ title, description, level, icon: Icon, color, image }, index) => <article key={title} className={styles.card} style={{ '--card-index': index, '--card-color': color } as React.CSSProperties}><div className={styles.cardMedia}><img src={image} alt="" loading="lazy" /><div className={styles.cardBadges}><span>CURSO</span><span>{level}</span></div></div><div className={styles.cardContent}><div className={styles.cardTitle}><span><Icon aria-hidden="true" /></span><h3>{title}</h3></div><p>{description}</p><small>MODULE / {String(index + 1).padStart(2, '0')}</small></div></article>)}</div>
    <footer className={styles.footer}><p>O futuro será construído por pessoas que sabem trabalhar junto com a Inteligência Artificial.</p><a href="#formacoes">Explorar o universo da IA <Sparkles aria-hidden="true" /></a></footer>
  </section>
}
