import type { PropsWithChildren } from 'react'

interface Props extends PropsWithChildren { id?: string; className?: string; labelledBy?: string }
export function SectionContainer({ children, id, className = '', labelledBy }: Props) {
  return <section id={id} aria-labelledby={labelledBy} className={`relative mx-auto w-full max-w-[var(--max-width)] px-5 py-24 sm:px-8 lg:py-36 ${className}`}>{children}</section>
}
