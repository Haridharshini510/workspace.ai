import { Select } from '@/components/ui/Select'
import { itemStatusLabels, labelOptions, priorityLabels } from '@/lib/constants'

interface WorkspaceItemFiltersProps {
  filters: Record<string, string>
  onChange: (filters: Record<string, string>) => void
}

const statusOptions = [{ value: '', label: 'All Statuses' }, ...labelOptions(itemStatusLabels)]
const priorityOptions = [{ value: '', label: 'All Priorities' }, ...labelOptions(priorityLabels)]

export function WorkspaceItemFilters({ filters, onChange }: WorkspaceItemFiltersProps) {
  const update = (key: string, value: string) => {
    const next = { ...filters }
    if (value) {
      next[key] = value
    } else {
      delete next[key]
    }
    onChange(next)
  }

  return (
    <div className="flex flex-wrap gap-2">
      <label><span className="sr-only">Filter by status</span><Select value={filters.status ?? ''} onChange={(v) => update('status', v)} options={statusOptions} /></label>
      <label><span className="sr-only">Filter by priority</span><Select value={filters.priority ?? ''} onChange={(v) => update('priority', v)} options={priorityOptions} /></label>
    </div>
  )
}
