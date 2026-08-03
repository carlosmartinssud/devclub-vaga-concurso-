import { ArrowUpRight } from 'lucide-react'
import styles from './FinalManifesto.module.css'

export function FinalManifesto() {
  return <section className={styles.section} aria-labelledby="manifesto-title"><div className={styles.silence} aria-hidden="true"><i /><i /><i /></div><div className={styles.content}><p>UMA ÚLTIMA LINHA</p><h2 id="manifesto-title">O futuro não pertence a quem espera.<br /><span>Pertence a quem constrói.</span></h2><strong>Seu próximo commit pode mudar sua vida.</strong><a href="#formacoes">Quero ser aluno <ArrowUpRight aria-hidden="true" /></a></div></section>
}
