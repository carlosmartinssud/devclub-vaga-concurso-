import type { SectionContent } from '../types/content'

export const navigation = [
  { label: 'Sobre', href: '#sobre' }, { label: 'Formações', href: '#formacoes' },
  { label: 'Jornada', href: '#jornada' }, { label: 'Comunidade', href: '#comunidade' },
]

export const sections: SectionContent[] = [
  { id: 'sobre', eyebrow: 'O ecossistema', title: 'Muito mais do que cursos. Um ecossistema para formar desenvolvedores.', description: 'O DevClub foi criado para transformar conhecimento em prática. Aqui você aprende construindo projetos, domina tecnologias modernas e evolui dentro de uma comunidade preparada para acompanhar sua jornada.' },
  { id: 'formacoes', eyebrow: 'Formações', title: 'Escolha uma trilha. Construa uma carreira.', description: 'Cada formação foi organizada para levar você do básico ao nível profissional. Uma evolução contínua, com projetos práticos, desafios e aplicações utilizadas no mercado.' },
  { id: 'jornada', eyebrow: 'Projetos', title: 'Aprender construindo.', description: 'Cada projeto aproxima você dos desafios encontrados no mercado e fortalece seu portfólio com experiências práticas.' },
  { id: 'empresas', eyebrow: 'Empresas', title: 'Talento preparado encontra oportunidade.', description: 'Uma ponte entre pessoas desenvolvedoras e times que valorizam capacidade prática.' },
  { id: 'tutores', eyebrow: 'Mentorias', title: 'Aprenda com profissionais que vivem tecnologia.', description: 'Receba orientação, acompanhe mentorias e desenvolva sua capacidade técnica com o apoio de especialistas.' },
  { id: 'metricas', eyebrow: 'Números e resultados', title: 'Evolução que pode ser acompanhada.', description: 'Indicadores provisórios darão lugar a resultados verificados e histórias reais da comunidade.' },
  { id: 'comunidade', eyebrow: 'Comunidade', title: 'Você nunca aprende sozinho.', description: 'Compartilhe conhecimento, participe de mentorias, interaja com outros alunos e evolua em uma comunidade apaixonada por tecnologia.' },
]
