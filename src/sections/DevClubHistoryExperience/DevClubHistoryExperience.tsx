import styles from './DevClubHistoryExperience.module.css'

export function DevClubHistoryExperience() {
  const goToFormations = () => document.getElementById('formacoes')?.scrollIntoView({ behavior: 'smooth' })

  return <section className={styles.section} aria-labelledby="devclub-history-title">
    <div className={styles.atmosphere} aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
    <div className={styles.content}>
      <span>DEVCLUB / ORIGEM</span>
      <h2 id="devclub-history-title">Conheça a história do DevClub</h2>
      <p>Uma jornada construída para transformar vidas através da tecnologia.<br /><br />Em 2017, Rodolfo Mori decidiu mudar completamente o rumo da sua carreira. Na época, trabalhava como eletricista, mas acreditava que a tecnologia poderia transformar sua vida.<br /><br />Mesmo enfrentando uma rotina intensa de trabalho, aproveitava cada momento livre para estudar programação. Muitos desses estudos aconteciam durante o horário de almoço, demonstrando que determinação e disciplina podem abrir portas para grandes oportunidades.<br /><br />Com muito esforço, prática e dedicação, conquistou sua transição para o mercado de tecnologia. O que começou como um sonho pessoal evoluiu para um propósito maior: ajudar outras pessoas a seguirem o mesmo caminho.<br /><br />Assim nasceu o DevClub, uma comunidade criada para ensinar programação de forma prática, aproximar alunos do mercado de trabalho e gerar oportunidades reais de crescimento profissional.<br /><br />Hoje, milhares de pessoas fazem parte dessa jornada, aprendendo com projetos reais, acompanhamento de mentores experientes e uma metodologia voltada para quem deseja construir uma carreira sólida na tecnologia.<br /><br />Mais do que ensinar programação, o DevClub acredita que a educação pode transformar vidas e criar novas oportunidades para o futuro.</p>
      <button type="button" onClick={goToFormations}>Conheça as Formações <b aria-hidden="true">→</b></button>
    </div>
  </section>
}
