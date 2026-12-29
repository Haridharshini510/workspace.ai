import { Link } from 'react-router-dom'
import { CheckCircle2, Inbox, X } from 'lucide-react'
import { priorityLabels, routes } from '@/lib/constants'
import { statusLabel } from '@/lib/utils'
import type { TimelineEntry } from '@/types/timeline'

interface Props {
  entry: TimelineEntry
  onDismiss?: (id: string, source: TimelineEntry['source']) => void
  showDate: boolean
  today: Date
}

function dayLabel(date: Date, today: Date) {
  if (date.toDateString() === today.toDateString()) return 'Today'
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow'
  return date.toLocaleDateString('en-US', { weekday: 'long' })
}

export function TimelineEntryCard({ entry, showDate, today, onDismiss }: Props) {
  const date = entry.deadline ? new Date(entry.deadline) : null
  const task = entry.source === 'commitment'
  const Source = task ? CheckCircle2 : Inbox
  const path = task ? routes.commitments : routes.info

  return (
    <div className={date ? 'tl-entry tl-dated' : 'tl-entry'}>
      {date && <>
        {showDate && <time className="tl-date" dateTime={entry.deadline}>
          <strong>{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</strong>
          {dayLabel(date, today)}
        </time>}
        <span className="tl-line" aria-hidden="true" />
      </>}
      <article className="tl-card">
        <Link to={path + '?item=' + encodeURIComponent(entry._id)}>
          <div className="tl-meta">
            <Source size={14} />{task ? 'Commitment' : 'Inbox'}
            {date && <time dateTime={entry.deadline} title={date.toLocaleString()}>
              {date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
            </time>}
          </div>
          <h3>{entry.title}</h3>
          <p>{entry.description}</p>
          <div className="tl-meta">
            <span data-level={entry.priority}>{priorityLabels[entry.priority]}</span>
            <span>{statusLabel(entry.status)}</span>
          </div>
        </Link>
        {onDismiss && <button title="Hide from timeline" aria-label={'Hide from timeline: ' + entry.title}
          onClick={() => onDismiss(entry._id, entry.source)}><X size={16} /></button>}
      </article>
    </div>
  )
}
