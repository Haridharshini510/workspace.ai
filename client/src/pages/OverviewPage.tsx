import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays, Clock3, Circle, TriangleAlert } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useTimeline } from '@/hooks/use-timeline'
import { useWorkspaceItems } from '@/hooks/use-workspace-items'
import { itemTypeLabels, routes } from '@/lib/constants'
import type { TimelineEntry } from '@/types/timeline'
import type { WorkspaceItem } from '@/types/workspace-item'
import './overview.css'

const shortDate = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' })
const clock = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
const day = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' })

const relative = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

function receivedAt(date: Date, now: Date) {
  const minutes = Math.floor((now.getTime() - date.getTime()) / 60000)
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return relative.format(-minutes, 'minute')
  if (date.toDateString() === now.toDateString()) return relative.format(-Math.floor(minutes / 60), 'hour')
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  return date.toDateString() === yesterday.toDateString() ? 'Yesterday' : shortDate.format(date)
}

function RecentItem({ item, now }: { item: WorkspaceItem; now: Date }) {
  const gmail = /^gmail(:|$)/i.test(item.source)
  const source = gmail ? 'Gmail' : item.source?.trim() || itemTypeLabels[item.type]
  const created = new Date(item.createdAt)
  return (
    <Link className="ov-row ov-recent" to={routes.itemDetail(item._id)}>
      <span className="ov-source" aria-hidden="true">
        {gmail ? <img width="16" src="/verseo/app1.svg" alt="" /> : source.charAt(0).toUpperCase()}
      </span>
      <span>
        {item.title}
        <small>
          <span title={source}>{source}</span>
          <time dateTime={item.createdAt} title={created.toLocaleString()}>{receivedAt(created, now)}</time>
        </small>
      </span>
    </Link>
  )
}

function Entry({ entry, now }: { entry: TimelineEntry; now: Date }) {
  const task = entry.source === 'commitment'
  const Icon = task ? Circle : CalendarDays
  if (!entry.deadline) return null
  const due = new Date(entry.deadline)
  const today = due.toDateString() === now.toDateString()
  const late = due < now
  return (
    <Link className="ov-row" to={task ? routes.commitments : routes.itemDetail(entry._id)}>
      <Icon size={17} aria-hidden="true" />
      <span>{entry.title}<small>{task ? 'Commitment' : 'Workspace item'}</small></span>
      <time dateTime={entry.deadline} title={due.toLocaleString()} className={late ? 'ov-late' : ''}>
        {late && <span>Overdue</span>}{today ? clock.format(due) : shortDate.format(due)}
      </time>
    </Link>
  )
}

export default function OverviewPage() {
  const { user } = useAuth()
  const timeline = useTimeline('deadline')
  const inbox = useWorkspaceItems()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000)
    return () => window.clearInterval(timer)
  }, [])

  const tomorrow = new Date(now)
  tomorrow.setHours(24, 0, 0, 0)
  const { overdue = [], upcoming = [] } = timeline.data ?? {}
  const today = upcoming.filter(entry => entry.deadline && new Date(entry.deadline) < tomorrow)
  const later = upcoming.filter(entry => entry.deadline && new Date(entry.deadline) >= tomorrow)
  const focus = [...overdue.slice(0, 3), ...today.slice(0, 3)]
  const recent = [...(inbox.data ?? [])].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).slice(0, 5)
  const firstName = user?.name.trim().split(/\s+/)[0]
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="ov">
      <header>
        <p>{day.format(now)}</p>
        <h1>{greeting}{firstName && ', ' + firstName}.</h1>
      </header>
      <div className="ov-columns">
        <div>
          <section>
            <h2><TriangleAlert size={17} />Needs attention {focus.length > 0 && <span className="ov-count">{focus.length}</span>}</h2>
            {timeline.isPending ? <p>Loading deadlines...</p> : timeline.isError ? (
              <p>Could not load deadlines. <button onClick={() => timeline.refetch()}>Retry</button></p>
            ) : focus.length ? focus.map(entry => (
              <Entry key={entry.source + entry._id} entry={entry} now={now} />
            )) : <p>Nothing overdue or due today.</p>}
          </section>
          <section>
            <h2><Clock3 size={17} />Upcoming {later.length > 0 && <span className="ov-count">{Math.min(5, later.length)}</span>}</h2>
            {timeline.isSuccess && (later.length ? later.slice(0, 5).map(entry => (
              <Entry key={entry.source + entry._id} entry={entry} now={now} />
            )) : <p>{timeline.data.summary.upcoming > upcoming.length ? 'See Timeline for more dates.' : 'No dates scheduled after today.'}</p>)}
            <Link className="ov-more" to={routes.timeline}>View full timeline <ArrowUpRight size={14} /></Link>
          </section>
        </div>
        <section className="ov-feed">
          <h2>Recently received</h2>
          {inbox.isPending ? <p>Loading inbox...</p> : inbox.isError ? (
            <p>Could not load your inbox. <button onClick={() => inbox.refetch()}>Retry</button></p>
          ) : recent.length ? recent.map(item => (
            <RecentItem key={item._id} item={item} now={now} />
          )) : <p>Open Inbox to sync Gmail or add your first item.</p>}
          <Link className="ov-more" to={routes.info}>View Inbox <ArrowUpRight size={14} /></Link>
        </section>
      </div>
    </div>
  )
}
