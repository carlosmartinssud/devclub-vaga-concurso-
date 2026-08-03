import { ArrowUpRight } from 'lucide-react'
import type { SectionContent } from '../../types/content'
import { AnimatedText } from '../motion/AnimatedText'
import { SectionContainer } from '../layout/SectionContainer'

export function ContentSection({ content, index }: { content: SectionContent; index: number }) {
  const headingId = `${content.id}-title`
  return <SectionContainer id={content.id} labelledBy={headingId}><div className="grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[.35fr_1fr]"><div><span className="text-xs text-white/35">0{index}</span><p className="mt-3 text-xs font-bold uppercase tracking-[.22em] text-cyan">{content.eyebrow}</p></div><div className="max-w-3xl"><AnimatedText as="h2" className="font-display text-4xl font-semibold tracking-[-.04em] sm:text-6xl">{content.title}</AnimatedText><p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{content.description}</p><div className="glass mt-10 flex min-h-48 items-end justify-between rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-glow)]"><span className="text-sm text-white/45">Módulo preparado para conteúdo e movimento</span><ArrowUpRight className="text-cyan" aria-hidden="true" /></div></div></div></SectionContainer>
}
