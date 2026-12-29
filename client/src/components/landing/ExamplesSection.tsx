import type { CSSProperties } from 'react'
import { examples, longCopy } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'
import { PixelGlyph } from './PixelGlyph'

import { Mail, FileText, Link2 } from 'lucide-react'

/** Six cards in two columns: copy card, mockup card, alternating. */
export function ExamplesSection() {
  return (
    <section id="examples" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={examples.eyebrow} title={examples.title} subtitle={longCopy.examples.subtitle} />

        <div className="ex-grid">
          {examples.items.map((item, i) => {
            const SourceIcon = i === 1 ? FileText : Mail
            const text = (
              <div className="ex-card rv" key={`t${i}`} style={{ '--d': `${i * 60}ms` } as CSSProperties}>
                <PixelGlyph shape={item.shape} tone={item.tone} size={32} />
                <h3>{item.title}</h3>
                <p>{longCopy.examples.items[i]}</p>
                <span className="ex-tags">{item.tags.join(' | ')}</span>
              </div>
            )
            const art = (
              <div className="ex-card art rv" key={`a${i}`} style={{ '--d': `${i * 60 + 60}ms` } as CSSProperties}>
                <span className="ex-label">{item.badge}</span>
                <div className="ex-art">
                  <div className="mini">
                    <div><SourceIcon size={16} aria-hidden="true" />{item.source}</div>
                    <strong>{item.subject}</strong>
                    <div><Link2 size={16} aria-hidden="true" />Linked commitment</div>
                    <strong>{item.action}</strong>
                    <small>{item.date}</small>
                  </div>
                </div>
              </div>
            )
            return i % 2 === 0 ? [text, art] : [art, text]
          })}
        </div>
      </div>
    </section>
  )
}
