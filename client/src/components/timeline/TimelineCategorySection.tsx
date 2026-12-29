import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useTimelineCategory } from '@/hooks/use-timeline'
import { TimelineEntryCard } from './TimelineEntryCard'
import { Pagination } from '@/components/ui/Pagination'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import type { TimelineCategory, TimelineSortBy, TimelineEntry } from '@/types/timeline'

interface Props {
  category: TimelineCategory
  label: string
  sortBy: TimelineSortBy
  initialEntries: TimelineEntry[]
  initialTotalPages: number
  today: Date
  onDismiss: (id: string, source: TimelineEntry['source']) => void
}

export function TimelineCategorySection({ category, label, sortBy, initialEntries, initialTotalPages, today, onDismiss }: Props) {
  const [page, setPage] = useState(1)
  const query = useTimelineCategory(category, sortBy, page, page > 1)
  const entries = page === 1 ? initialEntries : query.data?.entries ?? []
  const totalPages = page === 1 ? initialTotalPages : query.data?.pagination.totalPages ?? initialTotalPages

  useEffect(() => {
    if (page > Math.max(1, totalPages)) setPage(Math.max(1, totalPages))
  }, [page, totalPages])

  const groups = new Map<string, TimelineEntry[]>()
  for (const entry of entries) {
    const key = entry.deadline ? new Date(entry.deadline).toDateString() : 'undated'
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(entry)
  }

  return (
    <details className="tl-section" data-category={category} open>
      <summary><ChevronDown size={16} /><h2>{label}</h2></summary>
      {page > 1 && query.isLoading ? <LoadingSpinner /> : page > 1 && query.isError ? (
        <ErrorMessage message="Could not load entries." onRetry={() => query.refetch()} />
      ) : !entries.length ? <p className="tl-empty">No entries.</p> :
        Array.from(groups, ([day, items]) => (
          <div key={day}>
            {items.map((entry, index) => (
              <TimelineEntryCard key={entry._id} entry={entry} today={today}
                showDate={index === 0} onDismiss={onDismiss} />
            ))}
          </div>
        ))}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </details>
  )
}
