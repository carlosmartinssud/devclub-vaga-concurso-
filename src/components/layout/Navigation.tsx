import { navigation } from '../../data/site'

export function Navigation() {
  return <nav aria-label="Navegação principal" className="hidden md:block"><ul className="flex gap-7">{navigation.map(item => <li key={item.href}><a className="text-sm text-white/65 transition-colors hover:text-white" href={item.href}>{item.label}</a></li>)}</ul></nav>
}
