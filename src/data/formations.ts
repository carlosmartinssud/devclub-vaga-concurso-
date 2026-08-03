import { Braces, Database, Layers3 } from 'lucide-react'

export const formations = [
  { number: '01', title: 'Front End', description: 'Interfaces que unem precisão, movimento e experiência.', technologies: ['React', 'TypeScript', 'CSS'], level: 'Do zero ao avançado', duration: '7 meses', icon: Braces, accent: '#22d3ee' },
  { number: '02', title: 'Back End', description: 'Sistemas robustos, APIs escaláveis e dados bem arquitetados.', technologies: ['Node.js', 'SQL', 'APIs'], level: 'Fundamentos + prática', duration: '8 meses', icon: Database, accent: '#818cf8' },
  { number: '03', title: 'Full Stack', description: 'A visão completa para construir produtos de ponta a ponta.', technologies: ['React', 'Node.js', 'Cloud'], level: 'Formação completa', duration: '12 meses', icon: Layers3, accent: '#a78bfa' },
]
