import { Code2, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  useEffect(() => {
    const sectionAliases = [
      ['quem-somos', '#devclub-history-title', 'section'],
      ['nossos-alunos', '#market-title', 'section'],
      ['empresas', '.hero-companies', null],
      ['mentores', '[data-milestone]', null],
      ['laboratorios', '#inteligencia-artificial', null],
    ] as const

    sectionAliases.forEach(([id, selector, closest]) => {
      const match = document.querySelector(selector)
      const target = closest ? match?.closest(closest) : match
      if (target && !document.getElementById(id)) target.id = id
    })

    const sectionIds = ['inicio', 'empresas', 'formacoes', 'laboratorios', 'quem-somos', 'nossos-alunos', 'mentores']
    const update = () => {
      setScrolled(scrollY > 30)
      const marker = innerHeight * .38
      const current = sectionIds
        .map(id => ({ id, element: document.getElementById(id) }))
        .filter((item): item is { id: string; element: HTMLElement } => Boolean(item.element))
        .sort((a, b) => Math.abs(a.element.getBoundingClientRect().top - marker) - Math.abs(b.element.getBoundingClientRect().top - marker))[0]
      if (current) setActive(current.id)
    }
    update(); addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  const links = [
    { label: 'Início', href: '#inicio' },
    { label: 'Formações', href: '#formacoes' },
    { label: 'Nossos Alunos', href: '#nossos-alunos' },
    { label: 'Empresas', href: '#empresas' },
    { label: 'Mentores', href: '#mentores' },
    { label: 'Laboratórios', href: '#laboratorios' },
    { label: 'Quem Somos', href: '#quem-somos' },
  ]
  return <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}><div className="site-header-inner">
    <a href="#inicio" aria-label="DevClub — início" className="brand"><span className="brand-mark"><Code2 size={20} /></span><span>DEV<span>CLUB</span></span></a>
    <nav aria-label="Navegação principal" className="header-nav"><ul>{links.map(item => <li key={item.href}><a className={active === item.href.slice(1) ? 'is-active' : ''} href={item.href}>{item.label}</a></li>)}</ul></nav>
    <a href="#formacoes" className="header-cta">Quero ser aluno <span>↗</span></a>
    <button type="button" className="mobile-trigger" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Fechar menu' : 'Abrir menu'}>{open ? <X /> : <Menu />}</button>
  </div>
  <div id="mobile-navigation" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}><p>Explore o ecossistema</p>{links.map((item, index) => <a className={active === item.href.slice(1) ? 'is-active' : ''} key={item.href} href={item.href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{item.label}</a>)}<a href="#formacoes" onClick={() => setOpen(false)} className="mobile-menu-cta">Quero ser aluno ↗</a></div>
  </header>
}
