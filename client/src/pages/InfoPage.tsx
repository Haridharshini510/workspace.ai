import { useEffect, useRef, useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { CalendarDays, ChevronDown, Info, Megaphone, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { useWorkspaceItems, useCreateWorkspaceItem, useUpdateWorkspaceItem } from '@/hooks/use-workspace-items'
import { WorkspaceItemFilters } from '@/components/workspace-items/WorkspaceItemFilters'
import { WorkspaceItemForm } from '@/components/workspace-items/WorkspaceItemForm'
import { InboxReader, sourceLabel } from '@/components/workspace-items/InboxReader'
import { GmailSyncButton } from '@/components/gmail/GmailSyncButton'
import { Dialog } from '@/components/ui/Dialog'
import { Button } from '@/components/ui/Button'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { itemTypeLabels, priorityLabels, routes } from '@/lib/constants'
import type { WorkspaceItem, WorkspaceItemType } from '@/types/workspace-item'
import '@/components/workspace-items/inbox-feed.css'

const tabs = [
  ['', 'All'], ['information', 'Information'], ['announcement', 'Announcements'], ['event', 'Events']
] as const
const shortDate = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' })

function ItemDate({ item, now }: { item: WorkspaceItem; now: Date }) {
  const scheduled = item.eventDate || item.deadline
  const value = scheduled || item.createdAt
  const date = new Date(value)
  const tomorrow = new Date(now)
  tomorrow.setDate(now.getDate() + 1)
  const day = date.toDateString() === now.toDateString() ? 'Today' :
    date.toDateString() === tomorrow.toDateString() ? 'Tomorrow' : shortDate.format(date)
  const label = item.eventDate ? 'Event' : item.deadline ? 'Due' : 'Received'
  return <time dateTime={value} title={label + ' ' + date.toLocaleString()}>
    {item.deadline && !item.eventDate && 'Due '}{day}
    {scheduled && day === 'Today' && ', ' + date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
  </time>
}

export default function InfoPage() {
  const [params, setParams] = useSearchParams()
  const selected = params.get('item')
  const input = useRef<HTMLInputElement>(null)
  const feed = useRef<HTMLDivElement>(null)
  const [tab, setTab] = useState('')
  const [filters, setFilters] = useState<Record<string, string>>({})
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const [change, setChange] = useState<{ id: string; from: WorkspaceItemType; to: WorkspaceItemType }>()
  const list = useWorkspaceItems()
  const create = useCreateWorkspaceItem()
  const update = useUpdateWorkspaceItem({ notify: false })
  const current = list.data?.find(item => item._id === selected)
  const term = search.trim().toLowerCase()
  const matches = (list.data ?? []).filter(item => item.type !== 'opportunity' &&
    (!filters.priority || filters.priority === item.priority) && (!filters.status || filters.status === item.status) &&
    (!term || [item.title, item.description, sourceLabel(item), item.source, itemTypeLabels[item.type]]
      .some(text => text?.toLowerCase().includes(term))))
  const items = matches.filter(item => !tab || item.type === tab)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
  const count = Object.keys(filters).length
  const select = (id?: string) => setParams(id ? { item: id } : {}, { replace: true })
  const clear = () => { setSearch(''); setFilters({}); setTab(''); select() }

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!change) return
    const timer = window.setTimeout(() => setChange(undefined), 7000)
    return () => window.clearTimeout(timer)
  }, [change])

  useEffect(() => {
    if (!selected || !list.isSuccess) return
    const row = feed.current?.querySelector<HTMLButtonElement>('.feed-row[aria-expanded=true]')
    row?.scrollIntoView({ block: 'nearest' })
  }, [selected, list.isSuccess])

  useEffect(() => {
    function keydown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey || feed.current?.querySelector('.fixed')) return
      const target = e.target as HTMLElement
      if (target.matches('input,textarea,select,[contenteditable]')) return
      if (e.key === '/') {
        e.preventDefault()
        input.current?.focus()
      } else if (e.key === 'Escape' && selected) {
        feed.current?.querySelector<HTMLButtonElement>('.feed-row[aria-expanded=true]')?.focus()
        setParams({}, { replace: true })
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const rows = Array.from(feed.current?.querySelectorAll<HTMLButtonElement>('.feed-row') ?? [])
        if (!rows.length) return
        e.preventDefault()
        const index = rows.findIndex(row => row.parentElement?.contains(target))
        const next = index + (e.key === 'ArrowDown' ? 1 : -1)
        rows[Math.max(0, Math.min(rows.length - 1, next))].focus()
      }
    }
    document.addEventListener('keydown', keydown)
    return () => document.removeEventListener('keydown', keydown)
  }, [selected, setParams])

  function retag(item: WorkspaceItem, type: WorkspaceItemType, undo = false) {
    update.mutate({ id: item._id, payload: { type } }, { onSuccess: () => {
      setChange(undo ? undefined : { id: item._id, from: item.type, to: type })
      if (selected === item._id && tab && tab !== type) select()
    } })
  }

  if (current?.type === 'opportunity') {
    return <Navigate replace to={routes.opportunities + '?item=' + encodeURIComponent(current._id)} />
  }
  const changed = change && list.data?.find(item => item._id === change.id && item.type === change.to)

  return (
    <div className="feed ib-standalone" ref={feed}>
      <div className="feed-top">
        <div><h1>Inbox</h1><p aria-live="polite">{items.length} {items.length === 1 ? 'item' : 'items'} &middot; {tabs.find(([key]) => key === tab)?.[1]}</p></div>
        <div className="ib-search">
          <label><Search size={16} />
            <input ref={input} type="search" aria-label="Search Inbox" placeholder="Search inbox"
              value={search} onChange={e => { setSearch(e.target.value); if (selected) select() }} />
            <kbd>/</kbd>
          </label>
          <button className="ib-icon" aria-expanded={filtersOpen} aria-label="Filters" title="Filters"
            onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={16} />{count || null}</button>
        </div>
        <div className="feed-actions">
          <GmailSyncButton />
          <Button size="sm" aria-label="New item" title="New item" onClick={() => setFormOpen(true)}><Plus size={17} /></Button>
        </div>
      </div>
      {filtersOpen && <WorkspaceItemFilters filters={filters} onChange={next => { setFilters(next); select() }} />}
      <nav className="feed-tabs" aria-label="Inbox categories">
        {tabs.map(([key, label]) => <button key={key} aria-pressed={tab === key}
          onClick={() => { setTab(key); select() }}>
          {label}<span>{key ? matches.filter(item => item.type === key).length : matches.length}</span>
        </button>)}
      </nav>
      {!!(term || count) && <button className="feed-clear" onClick={clear}>Clear filters</button>}
      {list.isPending ? <LoadingSpinner /> : list.isError ? (
        <ErrorMessage message="Failed to load inbox." onRetry={() => list.refetch()} />
      ) : !items.length ? (
        <p className="ib-empty">{term || tab || count ? 'No matching items.' : 'Sync Gmail or add your first item to get started.'}</p>
      ) : items.map(item => {
        const open = selected === item._id
        const Mark = item.type === 'announcement' ? Megaphone : item.type === 'event' ? CalendarDays : Info
        return <section className="feed-entry" data-type={item.type} key={item._id}>
          <button className="feed-row" aria-expanded={open} onClick={() => select(open ? undefined : item._id)}>
            <span className="feed-mark"><Mark size={18} /></span>
            <span className="feed-body">
              <strong>{item.title}</strong>
              {!open && <span className="feed-preview">{item.description.split('\n')[0]}</span>}
              <span className="feed-tags"><span>{itemTypeLabels[item.type]}</span>
                <span data-level={item.priority}>{priorityLabels[item.priority]}</span>
              </span>
            </span>
            <span className="feed-when"><ItemDate item={item} now={now} /><span>{sourceLabel(item)}</span></span>
            <ChevronDown size={17} />
          </button>
          {open && <InboxReader item={item} onDeleted={() => select()} inline={{
            pending: update.isPending, onType: type => retag(item, type)
          }} />}
        </section>
      })}
      {!!items.length && <p className="feed-help">Up / Down to move &middot; Enter to expand &middot; Esc to close &middot; / to search</p>}
      {changed && change && <div className="feed-notice" role="status">
        Changed to {itemTypeLabels[change.to]}
        <button disabled={update.isPending} onClick={() => retag(changed, change.from, true)}>Undo</button>
      </div>}
      <Dialog open={formOpen} onClose={() => setFormOpen(false)} title="New Item">
        {formOpen && <WorkspaceItemForm onSubmit={data => create.mutate(data, { onSuccess: item => {
          setFormOpen(false)
          setSearch('')
          setFilters({})
          setTab('')
          select(item._id)
        } })} onCancel={() => setFormOpen(false)} isPending={create.isPending} />}
      </Dialog>
    </div>
  )
}
