import { useState } from 'react'
import type { CSSProperties } from 'react'
import { faq, longCopy } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'

function Row({
  q,
  a,
  open,
  onToggle,
  delay,
}: {
  q: string
  a: string
  open: boolean
  onToggle: () => void
  delay: number
}) {
  return (
    <div className={'faq-item rv' + (open ? ' on' : '')} style={{ '--d': `${delay}ms` } as CSSProperties}>
      <div className="faq-card">
        <button className="faq-q" aria-expanded={open} onClick={onToggle}>
          {q}
          <span className="faq-sign" aria-hidden="true" />
        </button>
        <div className="faq-a" aria-hidden={!open}>
          <div>
            <p>{a}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Two columns of three; the first row is open and one row is open at a time. */
export function FaqSection() {
  const [open, setOpen] = useState(0)
  const left = [0, 1, 2]
  const right = [3, 4, 5]

  return (
    <section id="faq" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} subtitle={longCopy.faq.subtitle} />

        <div className="faq-grid">
          {[left, right].map((col, ci) => (
            <div className="faq-col" key={ci}>
              {col.map((i, ri) => (
                <Row
                  key={faq.items[i].q}
                  q={faq.items[i].q}
                  a={longCopy.faq.answers[i]}
                  open={open === i}
                  onToggle={() => setOpen(open === i ? -1 : i)}
                  delay={ri * 70}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
