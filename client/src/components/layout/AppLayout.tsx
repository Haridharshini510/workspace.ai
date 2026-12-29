import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { TabNav } from './TabNav'
import { ThemeToggle } from './ThemeToggle'
import { UserMenu } from './UserMenu'
import logoImg from '@/assets/logo.png'
import './workspace.css'

const sidebarKey = 'workspace.sidebar.collapsed'

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(sidebarKey) === 'true')
  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose
  const toggleLabel = collapsed ? 'Expand sidebar' : 'Collapse sidebar'

  return (
    <div className="workspace" data-collapsed={collapsed}>
      <header className="ws-rail">
        <div className="ws-header">
          <Link to="/" className="ws-brand" aria-label="workspace.ai home">
            <span><img src={logoImg} alt="" className="dark:invert" /></span>
            <strong>workspace.ai</strong>
          </Link>
          <button
            type="button"
            className="ws-toggle"
            title={toggleLabel}
            aria-label={toggleLabel}
            aria-expanded={!collapsed}
            aria-controls="workspace-nav"
            onClick={() => {
              setCollapsed(!collapsed)
              localStorage.setItem(sidebarKey, String(!collapsed))
            }}
          >
            <ToggleIcon size={17} aria-hidden="true" />
          </button>
        </div>
        <TabNav />
        <div className="ws-account">
          <UserMenu />
          <ThemeToggle />
        </div>
      </header>
      <main className="ws-content">
        <Outlet />
      </main>
    </div>
  )
}
