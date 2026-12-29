import { landingSections } from '@/lib/landing-config'
import { useState } from 'react'
import { brand, footer, longCopy, nav } from '@/lib/landing-content'
import { routes } from '@/lib/constants'
import logo from '@/assets/logo.png'

export function Footer() {
  const [mail, setMail] = useState('')

  const [notice, setNotice] = useState(false)
  return (
    <footer id="contact" className="foot">
      <div className="foot-clouds" aria-hidden="true" />
      <div className="foot-grid">
        <div className="foot-cell">
          <span className="foot-brand">
            <span className="brand-mark"><img src={logo} alt="" /></span>
            {brand.name}
          </span>
          <p className="foot-blurb">{longCopy.footer.blurb}</p>
        </div>
        <div className="foot-cell foot-contact">
          <p className="foot-label">[ {footer.accountLabel} ]</p>
          <a className="foot-mail" href={routes.overview}>
            {nav.signIn}
          </a>
        </div>
      </div>

      <div className="foot-cols">
        {landingSections.newsletter && (
          <div className="foot-col newsletter">
            <h4>[ {footer.newsletterLabel} ]</h4>
            <h5>{footer.newsletterTitle}</h5>
            <form
              className="news"
              onSubmit={(e) => {
                e.preventDefault()
                setNotice(true)
              }}
            >
              <input
                required type="email"
                value={mail}
                onChange={(e) => setMail(e.target.value)}
                placeholder={brand.newsletterPlaceholder}
                aria-label={footer.newsletterLabel}
              />
              <button type="submit">{footer.newsletterCta}</button>
            </form>
            {notice && <p role="status">Newsletter signup is unavailable in this preview.</p>}
          </div>
        )}

        {footer.columns.filter(col => col.links.length).map((col) => (
          <div className="foot-col" key={col.label}>
            <h4>[ {col.label} ]</h4>
            <nav className="foot-links" aria-label={col.label}>
              {col.links.map(({ label, href }) => (
                <a key={href} href={href}>
                  {label}
                </a>
              ))}
            </nav>
          </div>
        ))}
      </div>

      <div className="foot-bottom">
        <span>{footer.copyright}</span>
        {landingSections.hero && <a className="end" href="#top">{footer.backToTop}</a>}
      </div>
    </footer>
  )
}
