import styles from './HistoryNarrative.module.css'

const chapters = [
  ['Capítulo 1', 'Uma ideia.'],
  ['Capítulo 2', 'Uma missão.'],
  ['Capítulo 3', 'Uma comunidade.'],
  ['Capítulo 4', 'Projetos reais.'],
  ['Capítulo 5', 'Tecnologias modernas.'],
  ['Capítulo 6', 'Transformando carreiras.'],
  ['Capítulo 7', 'O futuro começa agora.'],
]

export function HistoryNarrative({ chapter, visible }: { chapter: number; visible: boolean }) {
  if (!visible) return null
  const [label, message] = chapters[chapter] ?? chapters[0]
  return <div className={styles.narrative} key={chapter} aria-live="polite">
    <span>{label}</span>
    <strong>{message}</strong>
  </div>
}
