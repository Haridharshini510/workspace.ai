import type { CSSProperties } from 'react'
import { longCopy, results } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'
import { PixelGlyph } from './PixelGlyph'
import { LandingButton } from './LandingButton'
import logo from '@/assets/logo.png'
import { routes } from '@/lib/constants'

export function ResultsSection() {
  return (
    <section id="results" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={results.eyebrow} title={[results.title]} subtitle={longCopy.results.subtitle} />

        <div className="res-row">
          <div className="res-left rv">
            <div className="res-left-card">
              <span className="res-brand">
                <span className="brand-mark"><img src={logo} alt="" /></span>
                workspace.ai
              </span>
              <div className="res-left-body">
                <h3>{results.left.title}</h3>
                <p>{longCopy.results.leftBody}</p>
                <p className="res-kick">{results.left.kicker}</p>
                <LandingButton className="btn" href={routes.overview}>
                  {results.left.cta}
                </LandingButton>
              </div>
            </div>
          </div>

          <div className="res-panel rv" style={{ '--d': '80ms' } as CSSProperties}>
            <div className="res-head">
              <PixelGlyph shape="corners" tone="lavender" size={32} />
              <div>
                <h3>{results.panel.title}</h3>
                <p>{results.panel.subtitle}</p>
              </div>
            </div>
            <ul className="timeline-sample">
              {results.panel.rows.map(row => (
                <li key={row.group}>
                  <span>{row.group}</span>
                  <div><small>{row.kind}</small>{row.title}</div>
                  <small>{row.date}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
