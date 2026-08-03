import { SectionContainer } from '../../components/layout/SectionContainer'
import { MagneticButton } from '../../components/ui/MagneticButton'

export function FinalCTA() {
  return <SectionContainer id="cta"><div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,.13),rgba(124,58,237,.2),rgba(255,255,255,.03))] px-6 py-16 text-center sm:px-12 sm:py-24"><p className="text-xs font-bold uppercase tracking-[.25em] text-cyan">Seu próximo capítulo</p><h2 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-semibold tracking-[-.05em] sm:text-7xl">O próximo passo da sua carreira começa agora.</h2><p className="mx-auto mb-9 mt-6 max-w-xl text-muted">A tecnologia evolui todos os dias. Quem aprende continuamente está preparado para construir o futuro. Comece hoje sua jornada no DevClub.</p><MagneticButton href="#formacoes">Quero ser aluno</MagneticButton></div></SectionContainer>
}
