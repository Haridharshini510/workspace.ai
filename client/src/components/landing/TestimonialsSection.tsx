import type { CSSProperties } from 'react'
import { longCopy, testimonials } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'

const AVATARS = ['/verseo/avatar0.png', '/verseo/avatar1.png', '/verseo/avatar2.png']

/** Three quote cards: mark, rating, quote, person. */
export function TestimonialsSection() {
  return (
    <section id="testimonials" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={testimonials.eyebrow} title={testimonials.title} subtitle={longCopy.testimonials.subtitle} />

        <div className="tst-grid">
          {testimonials.items.map((item, i) => (
            <div key={item.name} className="tst rv" style={{ '--d': `${i * 90}ms` } as CSSProperties}>
              <div className="tst-top">
                <span className="quote">“</span>
                <span className="rate">
                  {item.rating}
                  <span className="stars">★</span>
                </span>
              </div>
              <p>{longCopy.testimonials.quotes[i]}</p>
              <div className="tst-who">
                <img src={AVATARS[i % AVATARS.length]} alt="" />
                <span>
                  <span className="nm">{item.name}</span>
                  <span className="rl">{item.role}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
