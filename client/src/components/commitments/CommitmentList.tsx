import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, ChevronDown, Link2, Pencil, Trash2 } from 'lucide-react'
import { commitmentStatusLabels, priorityLabels, routes } from '@/lib/constants'
import { formatDate } from '@/lib/utils'
import type { Commitment, CommitmentStatus } from '@/types/commitment'

interface Props {
  commitments: Commitment[]
  onEdit: (item: Commitment) => void
  onDelete: (item: Commitment) => void
  onStatusChange: (id: string, status: CommitmentStatus) => void
  statusPending: boolean
  filteredStatus?: string
  sort: string
}

const groups = ['Overdue', 'Today', 'Upcoming', 'No deadline', 'Completed', 'Dismissed'] as const
const priorities = { urgent: 0, high: 1, medium: 2, low: 3 }

function groupFor(item: Commitment, now: Date) {
  if (item.status === 'completed') return 'Completed'
  if (item.status === 'dismissed') return 'Dismissed'
  if (!item.deadline) return 'No deadline'
  const due = new Date(item.deadline)
  if (due < now) return 'Overdue'
  return due.toDateString() === now.toDateString() ? 'Today' : 'Upcoming'
}

function TaskRow({ item, targeted, onEdit, onDelete, onStatusChange, statusPending }: Pick<Props, 'onEdit' | 'onDelete' | 'onStatusChange' | 'statusPending'> & { item: Commitment; targeted: boolean }) {
  const [expanded, setExpanded] = useState(targeted)
  const title = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!targeted) return
    setExpanded(true)
    const button = title.current
    const group = button?.closest('details')
    if (group) group.open = true
    button?.focus({ preventScroll: true })
    button?.scrollIntoView({ block: 'center' })
  }, [targeted])
  const done = item.status === 'completed'
  const action = done ? 'Reopen' : 'Complete'
  return (
    <li className="cm-row" data-status={item.status}>
      <button className="cm-check" disabled={statusPending} aria-label={action + ' ' + item.title}
        title={done ? 'Reopen as Not Started' : 'Mark complete'}
        onClick={() => onStatusChange(item._id, done ? 'not_started' : 'completed')}>
        <span>{done && <Check size={13} strokeWidth={3} />}</span>
      </button>
      <button ref={title} className="cm-title" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
        <strong>{item.title}</strong>
        {!expanded && <small>{item.description}</small>}
      </button>
      <span className="cm-priority" data-level={item.priority}>{priorityLabels[item.priority]}</span>
      <time dateTime={item.deadline}>{item.deadline ? formatDate(item.deadline) : 'No date'}</time>
      <select aria-label={'Status for ' + item.title} value={item.status} disabled={statusPending}
        onChange={event => onStatusChange(item._id, event.target.value as CommitmentStatus)}>
        {Object.entries(commitmentStatusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
      <div className="cm-actions">
        <button aria-label={'Edit ' + item.title} title="Edit" onClick={() => onEdit(item)}><Pencil size={15} /></button>
        <button aria-label={'Delete ' + item.title} title="Delete" onClick={() => onDelete(item)}><Trash2 size={15} /></button>
      </div>
      {expanded && <div className="cm-detail">
        <p>{item.description}</p>
        {item.workspaceItemId && <Link to={routes.itemDetail(item.workspaceItemId)}><Link2 size={15} />Open linked item</Link>}
      </div>}
    </li>
  )
}

export function CommitmentList({ commitments, sort, filteredStatus, ...actions }: Props) {
  const [params] = useSearchParams()
  const target = params.get('item')
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000)
    return () => window.clearInterval(timer)
  }, [])

  const grouped = new Map<string, Commitment[]>()
  for (const item of commitments) {
    const key = groupFor(item, now)
    if (!grouped.has(key)) grouped.set(key, [])
    grouped.get(key)!.push(item)
  }

  return groups.map(group => {
    const items = grouped.get(group)
    if (!items) return null
    items.sort((a, b) => {
      const priority = priorities[a.priority] - priorities[b.priority]
      const date = (a.deadline ? Date.parse(a.deadline) : Infinity) - (b.deadline ? Date.parse(b.deadline) : Infinity)
      return sort === 'priority' ? priority || date : date || priority
    })
    const archived = group === 'Completed' || group === 'Dismissed'
    return (
      <details className="cm-group" key={group} data-group={group} open={!archived || !!filteredStatus}>
        <summary><ChevronDown size={15} />{group} <span>{items.length}</span></summary>
        <ul>{items.map(item => <TaskRow key={item._id} item={item} targeted={target === item._id} {...actions} />)}</ul>
      </details>
    )
  })
}
