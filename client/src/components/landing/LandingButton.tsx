import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  variant?: 'primary' | 'secondary'
  href?: string
  className?: string
  onClick?: () => void
}

/** The two button styles used across the page: solid near-black and white outline. */
export function LandingButton({ children, variant = 'primary', href, className = '', onClick }: Props) {
  const cls = `btn${variant === 'secondary' ? ' ghost' : ''} ${className}`
  const label = <span className="roll"><span>{children}</span><span aria-hidden="true">{children}</span></span>
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {label}
      </a>
    )
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {label}
    </button>
  )
}
