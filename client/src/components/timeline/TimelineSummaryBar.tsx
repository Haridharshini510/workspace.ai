import type { TimelineSummary } from '@/types/timeline'

const cards = [
  { key: 'overdue' as const, label: 'Overdue' },
  { key: 'upcoming' as const, label: 'Upcoming' },
  { key: 'completed' as const, label: 'Completed' },
  { key: 'undated' as const, label: 'Undated' },
]

export function TimelineSummaryBar({ summary }: { summary: TimelineSummary }) {
  return (
    <div className="tl-summary">
      {cards.map(({ key, label }) => (
        <div key={key} data-category={key}>
          <strong>{summary[key]}</strong>
          {label}
        </div>
      ))}
    </div>
  )
}
