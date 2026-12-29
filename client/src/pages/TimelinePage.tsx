import '@/components/timeline/timeline.css'
import { useEffect, useState } from 'react'
import { useTimeline } from '@/hooks/use-timeline'
import { useUpdateCommitment } from '@/hooks/use-commitments'
import { useUpdateWorkspaceItem } from '@/hooks/use-workspace-items'
import { TimelineSummaryBar } from '@/components/timeline/TimelineSummaryBar'
import { TimelineSortToggle } from '@/components/timeline/TimelineSortToggle'
import { TimelineCategorySection } from '@/components/timeline/TimelineCategorySection'
import { LoadingSpinner } from '@/components/ui/LoadingSpinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import type { TimelineSortBy } from '@/types/timeline'

const categories = [
  { key: 'overdue' as const, label: 'Overdue' },
  { key: 'upcoming' as const, label: 'Upcoming' },
  { key: 'completed' as const, label: 'Completed' },
  { key: 'undated' as const, label: 'Undated' },
]

export default function TimelinePage() {
  const [today, setToday] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setToday(new Date()), 60000)
    return () => window.clearInterval(timer)
  }, [])
  const [sortBy, setSortBy] = useState<TimelineSortBy>('deadline')
  const { data, isLoading, isError, refetch } = useTimeline(sortBy)

  const updateCommitment = useUpdateCommitment()
  const updateWorkspaceItem = useUpdateWorkspaceItem()

  const handleDismiss = (id: string, source: 'commitment' | 'workspace_item') => {
    if (source === 'commitment') {
      updateCommitment.mutate({ id, payload: { hiddenFromTimeline: true } })
    } else {
      updateWorkspaceItem.mutate({ id, payload: { hiddenFromTimeline: true } })
    }
  }

  return (
    <div className="tl">
      <div className="tl-header">
        <h1>Timeline</h1>
        <TimelineSortToggle sortBy={sortBy} onChange={setSortBy} />
      </div>

      {isLoading && <LoadingSpinner />}
      {isError && <ErrorMessage message="Failed to load timeline." onRetry={() => refetch()} />}

      {data && (
        <>
          <TimelineSummaryBar summary={data.summary} />
          <div>
            {categories.map(({ key, label }) => (
              <TimelineCategorySection
                key={key + sortBy}
                category={key}
                label={label}
                today={today}
                sortBy={sortBy}
                initialEntries={data[key]}
                initialTotalPages={data.pagination[key].totalPages}
                onDismiss={handleDismiss}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
