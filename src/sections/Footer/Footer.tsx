import { Code2 } from 'lucide-react'

export function Footer() {
  return <footer className="border-t border-white/10 px-5 py-10 sm:px-8"><div className="mx-auto flex max-w-[var(--max-width)] flex-col gap-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between"><a href="#inicio" className="flex items-center gap-2 font-bold text-white" aria-label="Voltar ao início"><Code2 size={19} className="text-cyan" aria-hidden="true" />DEVCLUB</a><p>© {new Date().getFullYear()} DevClub. Conteúdo provisório para validação.</p><a href="#inicio" className="hover:text-white">Voltar ao topo ↑</a></div></footer>
}
