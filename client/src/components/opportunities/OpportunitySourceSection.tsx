import { ChevronDown } from 'lucide-react'
import { sourceLabel } from '@/components/workspace-items/InboxReader'
import { itemStatusLabels, priorityLabels } from '@/lib/constants'
import type { WorkspaceItem } from '@/types/workspace-item'

interface Props {
  label: string
  items: WorkspaceItem[]
  selectedId?: string
  onSelect: (id: string) => void
}

const shortDate = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' })

export function OpportunitySourceSection({ label, items, selectedId, onSelect }: Props) {
  return (
    <details className="op-group" open>
      <summary><ChevronDown size={14} /><strong>{label}</strong> {items.length}</summary>
      {items.map(item => (
        <button className="ib-row" key={item._id} onClick={() => onSelect(item._id)}
          aria-current={selectedId === item._id ? 'true' : undefined}>
          <span className="ib-line">
            <strong>{item.title}</strong>
            <span>{sourceLabel(item)} &middot; {itemStatusLabels[item.status]}</span>
            <small>
              {item.deadline && <time dateTime={item.deadline} title={new Date(item.deadline).toLocaleString()}>
                Due {shortDate.format(new Date(item.deadline))}
              </time>}
              <i data-priority={item.priority} />{priorityLabels[item.priority]} priority
            </small>
          </span>
        </button>
      ))}
    </details>
  )
}
