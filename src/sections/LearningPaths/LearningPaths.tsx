import { useEffect, useRef } from 'react'
import { ArrowUpRight, Blocks, Braces, Cloud, Container, Database, GitBranch, Layers3, Rocket, Server, ShieldCheck, Users } from 'lucide-react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../components/motion/reducedMotionContext'

const labs = [
  { id: 'frontend', index: 'LAB / 01', title: 'Front End', statement: 'Interfaces que impressionam.', description: 'Aprenda HTML, CSS, JavaScript, TypeScript e React para criar aplicações modernas, rápidas e intuitivas. Construa experiências digitais que unem design, performance e usabilidade.', stack: ['React', 'TypeScript', 'CSS vivo'], icon: Braces },
  { id: 'backend', index: 'LAB / 02', title: 'Back End', statement: 'A inteligência por trás de cada aplicação.', description: 'Desenvolva APIs, bancos de dados, autenticação, integrações e arquiteturas escaláveis utilizando tecnologias amplamente adotadas pelo mercado.', stack: ['Node.js', 'APIs', 'Bancos de dados'], icon: Database },
  { id: 'fullstack', index: 'LAB / 03', title: 'Full Stack', statement: 'Do primeiro componente à aplicação completa.', description: 'Conecte Front-End, Back-End e banco de dados para desenvolver sistemas completos utilizando as principais tecnologias da atualidade.', stack: ['React', 'Node.js', 'Cloud'], icon: Layers3 },
]

const dashboardTech = [
  { name: 'React', mark: '⚛', color: '#61dafb' }, { name: 'Node.js', mark: 'N', color: '#83cd29' },
  { name: 'TypeScript', mark: 'TS', color: '#3178c6' }, { name: 'Python', mark: 'Py', color: '#ffd343' },
  { name: 'SQL', mark: 'DB', color: '#a78bfa' }, { name: 'API', mark: '{}', color: '#2dd4bf' },
]

const hubNodes = [
  { name: 'Node.js', icon: Server, color: '#83cd29' }, { name: 'SQL', icon: Database, color: '#818cf8' },
  { name: 'Cloud', icon: Cloud, color: '#60a5fa' }, { name: 'Docker', icon: Container, color: '#2496ed' },
  { name: 'Redis', icon: Blocks, color: '#dc382d' }, { name: 'Prisma', icon: GitBranch, color: '#a78bfa' },
]

function DashboardVisual() {
  return <div className="lab-interface" aria-hidden="true"><div className="interface-window dashboard-window"><div className="dashboard-main"><p>SUA JORNADA</p><h4>Aprenda. Crie. <span>Evolua.</span></h4><small>Domine as tecnologias mais demandadas do mercado.</small><div className="dashboard-tech">{dashboardTech.map(tech => <div key={tech.name} className="tech-glass" style={{ '--tech-color': tech.color } as React.CSSProperties}><b>{tech.mark}</b><span>{tech.name}</span></div>)}</div></div><div className="dashboard-stats"><div className="stat-glass stat-students"><Users /><strong>+25.000</strong><span>alunos</span><i /></div><div className="stat-glass stat-projects"><Rocket /><strong>+180</strong><span>projetos</span><i /></div><div className="stat-progress"><div><span>Progresso</span><b>75%</b></div><i><em /></i></div><div className="stat-glass stat-certificate"><ShieldCheck /><strong>12</strong><span>certificados</span><i /></div></div></div><div className="css-orbit">{'{ }'}</div></div>
}

function BackendHub() {
  return <div className="lab-server" aria-hidden="true">
    <div className="server-core"><i /><i /><i /><span>API</span><div className="reactor-layers"><b /><b /><b /></div><div className="reactor-light" /><div className="reactor-particles">{[0, 1, 2, 3, 4, 5].map(index => <i key={index} style={{ '--particle-index': index } as React.CSSProperties} />)}</div></div>
    {hubNodes.map((node, index) => { const Icon = node.icon; return <div key={node.name} className={`hub-node hub-node-${index}`} style={{ '--node-color': node.color, '--node-angle': `${index * 60}deg`, '--activation-delay': `${index * .65}s` } as React.CSSProperties}><span><Icon /><b>{node.name}</b><i className="node-spark" /><i className="node-ripple" /></span></div> })}
    {hubNodes.map((node, index) => <div key={`line-${node.name}`} className="hub-connection" style={{ '--node-angle': `${index * 60}deg`, '--pulse-delay': `${index * -.47}s` } as React.CSSProperties}><i /><i /><i /><b /></div>)}
    <div className="reactor-aura" />
  </div>
}

function StackPanel({ className, title, color, children }: { className: string; title: string; color: string; children: React.ReactNode }) {
  return <div className={`stack-layer ${className}`} style={{ '--stack-color': color } as React.CSSProperties}>
    <div className="stack-glass" aria-hidden="true"><i /><i /><i /></div>
    <svg className="stack-border-trace" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="98" height="98" rx="5" pathLength="1" /></svg>
    <div className="stack-energy-drop" aria-hidden="true"><i /><i /><i /></div>
    <div className="stack-impact" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="stack-holo-particles" aria-hidden="true">{Array.from({ length: 8 }, (_, index) => <i key={index} style={{ '--holo-index': index } as React.CSSProperties} />)}</div>
    <div className="stack-panel-head"><span className="stack-solid-icon">{className === 'layer-one' ? '⚛' : className === 'layer-two' ? 'JS' : '▰'}</span><b>{title}</b><i>×</i></div>
    <div className="stack-panel-content">{children}</div><i className="stack-particle" />
  </div>
}

function LabVisual({ type }: { type: string }) {
  if (type === 'frontend') return <DashboardVisual />
  if (type === 'backend') return <BackendHub />
  return <div className="lab-stack" aria-hidden="true">
    <StackPanel className="layer-one" title="Frontend" color="#61dafb"><div className="stack-code"><code><em>function</em> App() {'{'}</code><code>&nbsp; <strong>return</strong> <mark>&lt;Dashboard /&gt;</mark></code><code>{'}'}</code><small>React · TypeScript · CSS</small></div><div className="ui-preview"><header><i /><i /><i /></header><div><span className="ui-avatar">DV</span><b>Dashboard</b></div><figure><i /><i /><i /><i /></figure></div></StackPanel>
    <StackPanel className="layer-two" title="Backend" color="#f7df1e"><div className="stack-code"><code><mark>app.get</mark>('/api/data', <em>async</em> (req, res) =&gt; {'{'}</code><code>&nbsp; res.json(<strong>await</strong> db.query())</code><code>{'}'})</code><small>Node.js · Express · REST</small></div><div className="api-preview"><header><b>API</b><strong>200 OK</strong></header><span>{'{ "status": "ok", "requests": 248 }'}</span><figure>{[34,52,43,68,58,82,74,92].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</figure></div></StackPanel>
    <StackPanel className="layer-three" title="Database" color="#2563eb"><div className="stack-code"><code><em>CREATE TABLE</em> users (</code><code>&nbsp; id <strong>SERIAL PRIMARY KEY</strong>,</code><code>&nbsp; name <mark>VARCHAR(100)</mark></code><code>);</code><small>PostgreSQL · Prisma</small></div><div className="db-table"><header><b>ID</b><b>NAME</b><b>STATUS</b></header>{[['01','Ana Lima'],['02','João Silva'],['03','Maria Costa']].map(row => <div key={row[0]}><span>{row[0]}</span><span>{row[1]}</span><i /></div>)}</div></StackPanel>
    <div className="stack-beam"><i /><i /></div><div className="stack-system-badge"><span>● SYSTEM ONLINE</span></div>
  </div>
}

export function LearningPaths() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || !sectionRef.current) return
    const context = gsap.context(() => {
      document.querySelectorAll<HTMLElement>('.lab-environment').forEach(lab => {
        gsap.fromTo(lab.querySelector('.lab-visual'), { scale: .72, rotateY: -12, opacity: .15 }, { scale: 1, rotateY: 0, opacity: 1, scrollTrigger: { trigger: lab, start: 'top 85%', end: 'center center', scrub: 1.1 } })
        gsap.fromTo(lab.querySelector('.lab-copy'), { y: 80, opacity: 0 }, { y: 0, opacity: 1, scrollTrigger: { trigger: lab, start: 'top 72%', end: 'center 65%', scrub: .8 } })
      })
      const panels = gsap.utils.toArray<HTMLElement>('.lab-stack .stack-layer')
      panels.forEach(panel => gsap.set(panel, { xPercent: -50, yPercent: -50, rotateX: 64, rotateZ: -8, transformPerspective: 900 }))
      if (panels.length) {
        const cycle = gsap.timeline({ repeat: -1, repeatDelay: .35 })
        panels.forEach(panel => {
          const drop = panel.querySelector('.stack-energy-drop')
          const impact = panel.querySelector('.stack-impact')
          const trace = panel.querySelector('.stack-border-trace rect')
          const particles = panel.querySelectorAll('.stack-holo-particles i')
          cycle
            .set(panel, { zIndex: 12, '--stack-power': 0 })
            .fromTo(drop, { y: -190, opacity: 0, scale: .65 }, { y: 0, opacity: 1, scale: 1, duration: 1.25, ease: 'power2.in' })
            .to(drop, { scale: 2.4, opacity: 0, duration: .18, ease: 'power4.out' })
            .fromTo(impact, { scale: .15, opacity: 1 }, { scale: 2.15, opacity: 0, duration: .62, ease: 'expo.out' }, '<')
            .fromTo(trace, { strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, '<.08')
            .to(panel, { '--stack-power': 1, duration: .45, ease: 'power2.out' })
            .fromTo(particles, { opacity: 0, scale: .2 }, { opacity: .8, scale: 1, duration: .45, stagger: .035, ease: 'back.out(2)' }, '<')
            .to(panel, { rotateX: 7, rotateZ: -2, y: -7, duration: .95, ease: 'power4.inOut' }, '<.12')
            .to(panel, { y: -11, duration: 1.45, ease: 'sine.inOut' })
            .to(panel, { y: -7, duration: 1.45, ease: 'sine.inOut' })
            .to(panel, { '--stack-power': 0, rotateX: 64, rotateZ: -8, y: 0, duration: .9, ease: 'power3.inOut' })
            .set(panel, { zIndex: 1 })
            .set(trace, { opacity: 0 })
        })
      }
    }, sectionRef)
    return () => context.revert()
  }, [reduced])
  return <section ref={sectionRef} id="formacoes" aria-labelledby="labs-title" className="labs-stage"><header className="labs-intro"><p>TRÊS AMBIENTES. UMA TRANSFORMAÇÃO.</p><h2 id="labs-title">Escolha uma trilha.<br /><span>Construa uma carreira.</span></h2><div className="labs-axis" aria-hidden="true"><i /><i /></div></header>{labs.map(lab => { const Icon = lab.icon; return <article key={lab.id} className={`lab-environment lab-${lab.id}`}><div className="lab-atmosphere" aria-hidden="true" /><div className="lab-layout"><div className="lab-copy"><p>{lab.index}</p><span className="lab-icon"><Icon /></span><h3>{lab.title}</h3><strong>{lab.statement}</strong><p className="lab-description">{lab.description}</p><ul>{lab.stack.map(item => <li key={item}>{item}</li>)}</ul><a href="#inicio">Entrar no laboratório <ArrowUpRight /></a></div><div className="lab-visual"><LabVisual type={lab.id} /></div></div></article> })}</section>
}
