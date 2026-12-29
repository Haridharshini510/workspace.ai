import type { CSSProperties } from 'react'
import { features, longCopy } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'
import { PixelGlyph } from './PixelGlyph'

/** Four feature cards: a grey tile with a white card inset, each with its own
 *  pixel glyph shape and colour. */
export function FeaturesSection() {
  return (
    <section id="features" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={features.eyebrow} title={features.title} subtitle={longCopy.features.subtitle} />

        <div className="feat-row">
          {features.cards.map((card, i) => (
            <div key={card.title} className="feat-tile rv" style={{ '--d': `${i * 80}ms` } as CSSProperties}>
              <article className="feat-card">
                <PixelGlyph shape={card.shape} tone={card.tone} size={32} />
                <h3 className="feat-title">{card.title}</h3>
                <p className="feat-body">{longCopy.features.cards[i]}</p>
                <p className="feat-kick">{longCopy.features.kickers[i]}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
