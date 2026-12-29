import type { CSSProperties } from 'react'
import { difference, longCopy } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'

/** Three columns: two "before" cards and one highlighted "after" card. */
export function ProblemSection() {
  return (
    <section id="product" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={difference.eyebrow} title={difference.title} subtitle={longCopy.difference} />

        <div className="diff-row">
          {difference.columns.map((col, i) => (
            <div
              key={col.title}
              className={'diff-card rv' + (col.tone === 'good' ? ' alt' : '')}
              style={{ '--d': `${i * 90}ms` } as CSSProperties}
            >
              <span className={'diff-icon' + (col.tone === 'good' ? ' good' : '')}>
                {col.tone === 'good' ? '✓' : '×'}
              </span>
              <h3 className="diff-title">{col.title}</h3>
              <div className="diff-list">
                {col.items.map((item) => (
                  <span key={item} className={'diff-item' + (col.tone === 'good' ? ' good' : '')}>
                    <span className="mark">{col.tone === 'good' ? '+' : '—'}</span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
