import { useEffect, useRef, useState } from 'react'
import logo from '@/assets/logo.png'
import { nav } from '@/lib/landing-content'
import { routes } from '@/lib/constants'
import { LandingButton } from './LandingButton'

export function LandingNav() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
        menuButton.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1200px)')
    desktop.addEventListener('change', close)
    window.addEventListener('keydown', escape)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('keydown', escape)
    }
  }, [open])

  const links = nav.links.map(({ label, href }) => (
    <a key={href} href={href} className="nav-link" onClick={() => setOpen(false)}>
      {label}
    </a>
  ))

  return (
    <header className={'nav' + (open ? ' open' : '')}>
      <div className="wrap nav-in">
        <a href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><img src={logo} alt="" /></span>
          <span className="brand-name">{nav.wordmark}</span>
        </a>
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <a className="nav-link nav-sign-in" href={routes.overview}>{nav.signIn}</a>
        <LandingButton href={routes.overview} className="nav-cta">{nav.cta}</LandingButton>
        <button
          ref={menuButton}
          type="button"
          className="burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="landing-menu"
          onClick={() => setOpen(value => !value)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav id="landing-menu" aria-label="Mobile" className={'mobile-menu' + (open ? ' open' : '')}>
        {links}
        <a href={routes.overview}>{nav.signIn}</a>
        <LandingButton href={routes.overview}>{nav.cta}</LandingButton>
      </nav>
    </header>
  )
}
