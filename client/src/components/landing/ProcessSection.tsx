import type { CSSProperties } from 'react'
import { CalendarDays, Check, Clock, Link2, Mail } from 'lucide-react'
import { howItWorks, longCopy } from '@/lib/landing-content'
import { PixelGlyph } from './PixelGlyph'
import { SectionHeading } from './SectionHeading'
import { useInlineSteps, useScrollProgress } from './motion'
import './walkthrough.css'

function FellowshipExample({ index }: { index: number }) {
  const step = howItWorks.steps[index]
  return (
    <div className="walk-art" role="img" aria-label={[step.source, step.subject, step.detail, step.status].join('. ')}>
      {index === 0 && (
        <>
          <div className="walk-message">{step.detail}</div>
          <div className="walk-mail walk-paper">
            <div className="walk-line"><img src="/verseo/app1.svg" width="18" alt="" /> Gmail <span>{step.source}</span></div>
            <strong>{step.subject}</strong>
            <div className="walk-line"><PixelGlyph tone="green" shape="scatter" size={17} />{step.status}<Check /></div>
          </div>
        </>
      )}
      {index === 1 && (
        <>
          <div className="walk-sheet">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</div>
          <div className="walk-chip walk-a"><PixelGlyph tone="green" shape="scatter" size={17} />{step.status}</div>
          <div className="walk-chip walk-b"><PixelGlyph tone="amber" shape="plus" size={17} />Due Friday</div>
          <div className="walk-chip walk-c"><PixelGlyph tone="lavender" shape="corners" size={17} />Application</div>
        </>
      )}
      {index === 2 && (
        <>
          <div className="walk-paper walk-task">
            <div className="walk-line"><Link2 />{step.source}</div>
            <strong><mark>{step.subject}</mark></strong>
            <span>{step.detail}</span>
          </div>
          <div className="walk-chip walk-top"><CalendarDays />{step.status}</div>
          <div className="walk-chip walk-bottom"><Mail />Campus Office</div>
        </>
      )}
      {index === 3 && (
        <>
          <div className="walk-paper walk-plan">
            <div className="walk-line"><Clock />{step.source}</div>
            <strong>{step.subject}</strong>
            <div className="walk-line"><Check />{step.detail}</div>
          </div>
          <div className="walk-chip walk-top walk-done"><Check />{step.status}</div>
        </>
      )}
    </div>
  )
}

export function ProcessSection() {
  const { ref, p } = useScrollProgress<HTMLDivElement>(95)
  const inline = useInlineSteps()
  // The first transition is later to allow time to read the introduction.
  const boundaries = [0.34, 0.55, 0.76]
  const idx = boundaries.filter(at => p >= at).length
  // Only the selected preview is visible, even at an exact step boundary.
  const nearest = Math.min(...boundaries.map(at => Math.abs(p - at)))
  const lift = 6 * Math.max(0, 1 - nearest / 0.022)
  const position = inline ? 8 : Math.min(18, 4 + p * 16)
  const frame = Math.floor(position)
  const sky = {
    backgroundImage: 'url(/sky/walk-' + frame + '.webp)',
    '--sky-next': 'url(/sky/walk-' + Math.min(18, frame + 1) + '.webp)',
    '--sky-mix': position - frame,
    '--sky-offset': Math.max(0, (p - 0.34) / 0.66) * 510 + 'px',
  } as CSSProperties

  return (
    <section id="how-it-works" className={inline ? 'hiw hiw-inline' : 'hiw'}>
      <div className="hiw-sky" aria-hidden="true" />
      <div className="hiw-clouds" style={sky} aria-hidden="true" />

      <div className="wrap hiw-head">
        <SectionHeading eyebrow={howItWorks.eyebrow} title={howItWorks.title} subtitle={longCopy.howItWorks.subtitle} />
      </div>

      <div className="hiw-pin" ref={ref}>
        <div className="hiw-sticky">
          <div className="wrap hiw-grid">
            <div className="steps">
              {howItWorks.steps.map((step, i) => (
                <div key={step.title} className={'step' + (inline || i === idx ? ' on' : '')}>
                  <div className="step-card">
                    <span className="step-label">Step {i + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{longCopy.howItWorks.steps[i]}</p>
                    </div>
                    {inline && <FellowshipExample index={i} />}
                  </div>
                </div>
              ))}
            </div>

            {!inline && (
              <div className="hiw-stage">
                <p className="hiw-caption">{howItWorks.captions[idx]}</p>

                <div className="panel">
                  <div className="panel-col side" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <div className="panel-cell" key={i}>
                        <span />
                      </div>
                    ))}
                  </div>

                  <div className="panel-col mid">
                    <div className="panel-cell" aria-hidden="true">
                      <span />
                    </div>
                    <div className="panel-cell core">
                      {howItWorks.steps.map((step, i) => (
                        <div className={'panel-shot' + (i === idx ? ' on' : '')} key={step.title} style={i === idx ? { transform: 'translateY(' + lift + 'px)' } : undefined} aria-hidden={i !== idx}>
                          <FellowshipExample index={i} />
                        </div>
                      ))}
                    </div>
                    <div className="panel-cell" aria-hidden="true">
                      <span />
                    </div>
                  </div>

                  <div className="panel-col side" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                      <div className="panel-cell" key={i}>
                        <span />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
