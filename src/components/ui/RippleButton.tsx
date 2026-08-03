import { useRef, type MouseEvent, type PropsWithChildren } from 'react'

interface Props extends PropsWithChildren { onClick?: () => void; className?: string; ariaLabel?: string }
export function RippleButton({ children, onClick, className = '', ariaLabel }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  const ripple = (event: MouseEvent<HTMLButtonElement>) => {
    const button = ref.current
    if (!button) return
    const rect = button.getBoundingClientRect()
    button.style.setProperty('--ripple-x', `${event.clientX - rect.left}px`)
    button.style.setProperty('--ripple-y', `${event.clientY - rect.top}px`)
    button.classList.remove('is-rippling')
    requestAnimationFrame(() => button.classList.add('is-rippling'))
    onClick?.()
  }
  return <button ref={ref} type="button" aria-label={ariaLabel} onClick={ripple} className={`ripple-button ${className}`}>{children}</button>
}
