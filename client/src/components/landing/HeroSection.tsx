import { landingSections } from '@/lib/landing-config'
import type { CSSProperties } from 'react'
import { hero, heroGlyphs, longCopy } from '@/lib/landing-content'
import { WorkspacePreview } from './WorkspacePreview'
import { LandingButton } from './LandingButton'
import { PixelGlyph } from './PixelGlyph'


export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="hero-stars" aria-hidden="true" />
      <div className="hero-wash grid-wash" aria-hidden="true" />
      <div className="hero-glyphs" aria-hidden="true">
        {heroGlyphs.map((g, i) => (
          <PixelGlyph
            key={i}
            className="glyph"
            shape={g.shape}
            tone={g.tone}
            size={g.size}
            style={{ left: `${g.x * 100}%`, top: `${g.y * 100}%`, opacity: i < 3 ? 0.04 : 0.45 } as CSSProperties}
          />
        ))}
      </div>

      <div className="wrap hero-inner">
        <p className="eyebrow rv">
          <span>[</span>
          <span>{hero.eyebrow}</span>
          <span>]</span>
        </p>

        <h1 className="h1 rv" style={{ '--d': '0ms' } as CSSProperties}>
          {hero.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h1>

        <p className="hero-sub rv" style={{ '--d': '100ms' } as CSSProperties}>
          {longCopy.hero}
        </p>

        <div className="hero-btns rv" style={{ '--d': '200ms' } as CSSProperties}>
          <LandingButton href="/app">{hero.primary}</LandingButton>
          {landingSections.howItWorks && (
            <LandingButton variant="secondary" href="#how-it-works">
              {hero.secondary}
            </LandingButton>
          )}
        </div>

        <WorkspacePreview />
      </div>
    </section>
  )
}
