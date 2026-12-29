import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Search } from 'lucide-react'
import { useWorkspaceItems } from '@/hooks/use-workspace-items'
import { itemTypeLabels, routes } from '@/lib/constants'
import { formatDate } from '@/lib/utils'
import type { WorkspaceItem } from '@/types/workspace-item'

function context(item: WorkspaceItem) {
  const source = /^gmail:/i.test(item.source) ? 'Gmail' : item.source
  return [source, itemTypeLabels[item.type], formatDate(item.createdAt)].filter(Boolean).join(' / ')
}

export function ItemPicker({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const items = useWorkspaceItems()
  const [search, setSearch] = useState('')
  const [choosing, setChoosing] = useState(!value)
  if (items.isPending) return <p>Loading Inbox...</p>
  if (items.isError) return <p>Could not load Inbox. <button type="button" onClick={() => items.refetch()}>Retry</button></p>
  if (!items.data.length) return <p><Link className="underline" to={routes.info}>Add an Inbox item</Link> to link a commitment.</p>
  const selected = items.data.find(item => item._id === value)
  const matches = items.data.filter(item => (item.title + ' ' + context(item)).toLowerCase().includes(search.trim().toLowerCase()))
  return (
    <fieldset className="cm-picker">
      <legend>Linked Inbox item</legend>
      {selected && !choosing ? (
        <button type="button" onClick={() => setChoosing(true)}>
          <span>{selected.title}<small>{context(selected)}</small></span>Change
        </button>
      ) : <>
        <label><Search size={15} /><input type="search" aria-label="Search Inbox items" placeholder="Find an item by title or source"
          value={search} onChange={event => setSearch(event.target.value)} /></label>
        <div>
          {matches.map(item => (
            <button type="button" key={item._id} aria-pressed={value === item._id}
              onClick={() => { onChange(item._id); setChoosing(false); setSearch('') }}>
              <span>{item.title}<small>{context(item)}</small></span>
              {value === item._id && <Check size={16} />}
            </button>
          ))}
          {!matches.length && <p>No matching items.</p>}
        </div>
      </>}
    </fieldset>
  )
}
