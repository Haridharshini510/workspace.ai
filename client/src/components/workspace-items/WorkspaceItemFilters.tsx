import { Select } from '@/components/ui/Select'
import { itemTypeLabels, itemStatusLabels, labelOptions, priorityLabels } from '@/lib/constants'

interface WorkspaceItemFiltersProps {
  filters: Record<string, string>
  onChange: (filters: Record<string, string>) => void
}

const typeOptions = [{ value: '', label: 'All Types' }, ...labelOptions(itemTypeLabels)]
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
      <Select value={filters.type ?? ''} onChange={(v) => update('type', v)} options={typeOptions} />
      <Select value={filters.status ?? ''} onChange={(v) => update('status', v)} options={statusOptions} />
      <Select value={filters.priority ?? ''} onChange={(v) => update('priority', v)} options={priorityOptions} />
    </div>
  )
}
