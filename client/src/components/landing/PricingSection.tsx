import { useState } from 'react'
import type { CSSProperties } from 'react'
import { longCopy, pricing } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'
import { PixelGlyph } from './PixelGlyph'
import { LandingButton } from './LandingButton'

export function PricingSection() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} subtitle={longCopy.pricing.subtitle} />

        <div className={'toggle rv' + (annual ? ' annual' : '')} role="tablist" aria-label="Billing period">
          <span className="thumb" aria-hidden="true" />
          {pricing.toggle.map((label, i) => {
            const on = (i === 1) === annual
            return (
              <button
                key={label}
                role="tab"
                aria-selected={on}
                className={on ? 'on' : ''}
                onClick={() => setAnnual(i === 1)}
              >
                {label}
              </button>
            )
          })}
        </div>

        <div className="plans">
          {pricing.plans.map((plan, i) => (
            <div
              key={plan.name}
              className={'plan-tile rv' + (plan.featured ? ' featured' : '')}
              style={{ '--d': `${i * 90}ms` } as CSSProperties}
            >
              <div className="plan-card">
                <div className="plan-head">
                  <PixelGlyph shape={plan.shape} tone={plan.tone} size={32} />
                  {plan.featured ? <span className="plan-badge">{plan.badge}</span> : null}
                </div>
                <div>
                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-tag">{plan.tagline}</p>
                </div>
                <p className="price">{plan.price}</p>
                <LandingButton variant={plan.featured ? 'primary' : 'secondary'} href="/app">
                  {plan.cta}
                </LandingButton>
                <ul className="plan-feats">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <span className="dash" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
