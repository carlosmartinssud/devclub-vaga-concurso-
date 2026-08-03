export interface TechnologyIcon {
  id: string
  label: string
  mark: string
  color: string
  secondary?: string
}

export const technologyIcons: TechnologyIcon[] = [
  { id: 'react', label: 'React', mark: '⚛', color: '#61dafb' },
  { id: 'javascript', label: 'JavaScript', mark: 'JS', color: '#f7df1e' },
  { id: 'typescript', label: 'TypeScript', mark: 'TS', color: '#3178c6' },
  { id: 'node', label: 'Node.js', mark: 'N', color: '#83cd29' },
  { id: 'html', label: 'HTML5', mark: '5', color: '#e44d26' },
  { id: 'css', label: 'CSS3', mark: '3', color: '#2965f1' },
  { id: 'git', label: 'Git', mark: 'G', color: '#f05032' },
  { id: 'github', label: 'GitHub', mark: 'GH', color: '#ffffff' },
  { id: 'python', label: 'Python', mark: 'Py', color: '#3776ab', secondary: '#ffd343' },
  { id: 'n8n', label: 'N8N', mark: 'n8n', color: '#ea4b71' },
  { id: 'powerbi', label: 'Power BI', mark: 'BI', color: '#f2c811' },
  { id: 'sql', label: 'Banco de dados', mark: 'DB', color: '#8b5cf6' },
  { id: 'ai', label: 'Inteligência artificial', mark: 'AI', color: '#a78bfa', secondary: '#22d3ee' },
  { id: 'api', label: 'APIs', mark: 'API', color: '#2dd4bf' },
]
