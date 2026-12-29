import { CalendarDays, CheckSquare, Clock, Compass, Inbox, Link2, Megaphone, Sparkles } from 'lucide-react'
import { hero } from '@/lib/landing-content'
import './workspace-preview.css'

const tabs = [
  { label: 'Info', icon: Inbox },
  { label: 'Commitments', icon: CheckSquare },
  { label: 'Opportunities', icon: Compass },
  { label: 'Timeline', icon: Clock },
]

/** Illustrative records only. This component never reads a session or requests Gmail. */
export function WorkspacePreview() {
  return (
    <figure className="hero-stage" aria-label="Example of a Gmail message becoming a workspace item and a linked commitment">
      <div className="wp-mail rv">
        <div>
          <div className="wp-source">
            <img src="/verseo/app1.svg" alt="" width="17" height="13" />
            Gmail <span>Campus Office</span>
            <small>Just now</small>
          </div>
          <strong>{hero.message.subject}</strong>
          <p>{hero.message.body}</p>
        </div>
      </div>

      <div className="wp-window">
        <div className="wp-bar">
          <span aria-hidden="true"><i /><i /><i /></span>
          <small>workspace.ai</small>
        </div>
        <div className="wp-content">
          <div className="wp-tabs">
            {tabs.map(({ label, icon: Icon }) => (
              <span key={label}><Icon size={15} aria-hidden="true" />{label}</span>
            ))}
          </div>
          <div className="wp-list">
            <div className="wp-heading">Workspace Items <small>Example</small></div>
            <div className="wp-selected">
              <div className="wp-row">
                <Compass aria-hidden="true" />
                <strong>Campus Fellowship</strong>
                <span className="wp-kind">Opportunity</span>
                <span className="wp-priority">High</span>
                <span className="wp-date"><CalendarDays size={14} aria-hidden="true" />Friday</span>
              </div>
              <div className="wp-action">
                <Link2 size={16} aria-hidden="true" />
                <span><small>Linked commitment</small>{hero.message.action}</span>
                <span className="wp-status">Not started</span>
              </div>
            </div>
            <div className="wp-row">
              <Sparkles aria-hidden="true" />
              <strong>Design portfolio workshop</strong>
              <span className="wp-kind">Event</span>
              <span className="wp-date">Monday</span>
            </div>
            <div className="wp-row">
              <Megaphone aria-hidden="true" />
              <strong>Campus newsletter</strong>
              <span className="wp-kind">Announcement</span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}
