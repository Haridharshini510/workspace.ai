import { Link, useLocation } from 'react-router-dom'
import { House, Inbox, SquareCheck, Compass, Clock3 } from 'lucide-react'
import { routes } from '@/lib/constants'

const tabs = [
  { to: routes.overview, label: 'Overview', icon: House },
  { to: routes.info, label: 'Inbox', icon: Inbox },
  { to: routes.commitments, label: 'Commitments', icon: SquareCheck },
  { to: routes.opportunities, label: 'Opportunities', icon: Compass },
  { to: routes.timeline, label: 'Timeline', icon: Clock3 },
] as const

export function TabNav() {
  const { pathname } = useLocation()
  return (
    <nav className="ws-nav" id="workspace-nav" aria-label="Workspace">
      {tabs.map(({ to, label, icon: Icon }) => {
        const active = pathname === to || (to === routes.info && pathname.startsWith('/app/items/'))
        return (
          <Link key={to} to={to} title={label} aria-label={label} aria-current={active ? 'page' : undefined}>
            <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
