import { OpportunitySourceSection } from './OpportunitySourceSection'
import { sourceLabel } from '@/components/workspace-items/InboxReader'
import type { WorkspaceItem } from '@/types/workspace-item'

const order = ['Closing soon', 'Later', 'No deadline', 'Past deadline', 'Closed']
const known = ['Unstop', 'Devfolio', 'Devpost', 'Luma']

function deadline(item: WorkspaceItem) {
  return item.deadline ? Date.parse(item.deadline) : Infinity
}

function bucket(item: WorkspaceItem, now: number) {
  if (item.status === 'closed' || item.status === 'expired') return 'Closed'
  if (!item.deadline) return 'No deadline'
  const remaining = deadline(item) - now
  if (remaining < 0) return 'Past deadline'
  return remaining <= 7 * 86400000 ? 'Closing soon' : 'Later'
}

type Groups = [string, WorkspaceItem[]][]

export function groupOpportunities(items: WorkspaceItem[], bySource: boolean, now: number): Groups {
  const grouped = new Map<string, WorkspaceItem[]>()
  const rank = (item: WorkspaceItem) => order.indexOf(bucket(item, now))
  const sorted = [...items].sort((a, b) =>
    rank(a) - rank(b) ||
    (rank(a) >= 3 ? deadline(b) - deadline(a) : deadline(a) - deadline(b)) ||
    Date.parse(b.createdAt) - Date.parse(a.createdAt)
  )
  for (const item of sorted) {
    const key = bySource ? sourceLabel(item) : bucket(item, now)
    if (!grouped.has(key)) grouped.set(key, [])
    grouped.get(key)!.push(item)
  }

  const groups = [...grouped.entries()]
  if (!bySource) return groups
  const index = (source: string) => known.includes(source) ? known.indexOf(source) : known.length
  return groups.sort(([a], [b]) => index(a) - index(b) || a.localeCompare(b))
}

interface Props {
  groups: Groups
  selectedId?: string
  onSelect: (id: string) => void
}

export function OpportunityList({ groups, selectedId, onSelect }: Props) {
  return groups.map(([label, items]) => (
    <OpportunitySourceSection key={label} label={label} items={items}
      selectedId={selectedId} onSelect={onSelect} />
  ))
}
