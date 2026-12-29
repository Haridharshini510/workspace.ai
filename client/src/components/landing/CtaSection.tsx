import { routes } from '@/lib/constants'
import { landingSections } from '@/lib/landing-config'
import type { CSSProperties } from 'react'
import { cta, ctaGlyphs, longCopy } from '@/lib/landing-content'
import { LandingButton } from './LandingButton'
import { PixelGlyph } from './PixelGlyph'
import { useTypewriter } from './motion'

/** Closing call to action: headline, two buttons, scattered pixel glyphs and a
 *  faint terminal that types itself out. */
export function CtaSection() {
  const { ref, shown: typed } = useTypewriter(cta.terminal, 22, 220)

  return (
    <section id="contact-us" className="cta">
      <div className="wrap cta-inner">
        <div className="cta-glyphs" aria-hidden="true">
          {ctaGlyphs.map((g, i) => (
            <PixelGlyph
              key={i}
              className="glyph rv"
              shape={g.shape}
              tone={g.tone}
              size={g.size}
              style={{ left: `${g.x * 100}%`, top: `${g.y * 100}%`, '--d': `${i * 90}ms` } as CSSProperties}
            />
          ))}
        </div>

        <p className="eyebrow rv">
          <span>[</span>
          <span>{cta.eyebrow}</span>
          <span>]</span>
        </p>
        <h2 className="h2 cta-h rv" style={{ '--d': '70ms' } as CSSProperties}>
          {cta.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className="sub rv" style={{ '--d': '140ms' } as CSSProperties}>
          {longCopy.cta}
        </p>
        <div className="cta-btns rv" style={{ '--d': '210ms' } as CSSProperties}>
          <LandingButton href={routes.overview}>{cta.primary}</LandingButton>
          {landingSections.howItWorks && (
            <LandingButton variant="secondary" href="#how-it-works">
              {cta.secondary}
            </LandingButton>
          )}
        </div>

        <div ref={ref} className="term" aria-hidden="true">
          {typed.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
