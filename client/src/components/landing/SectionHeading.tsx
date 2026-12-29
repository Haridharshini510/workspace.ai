import type { CSSProperties } from 'react'

type Props = {
  eyebrow: string
  title: string[]
  subtitle?: string
  className?: string
}

/** Bracketed eyebrow, two-line display heading and centred subcopy. */
export function SectionHeading({ eyebrow, title, subtitle, className = '' }: Props) {
  return (
    <div className={className}>
      <p className="eyebrow rv">
        <span>[</span>
        <span>{eyebrow}</span>
        <span>]</span>
      </p>
      <h2 className="h2 rv" style={{ '--d': '80ms' } as CSSProperties}>
        {title.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </h2>
      {subtitle ? (
        <p className="sub rv" style={{ '--d': '160ms' } as CSSProperties}>
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
