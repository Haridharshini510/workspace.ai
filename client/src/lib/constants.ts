import type { Priority } from '@/types/common'
import type { CommitmentStatus } from '@/types/commitment'
import type { WorkspaceItemStatus, WorkspaceItemType } from '@/types/workspace-item'

export const queryKeys = {
  workspaceItems: {
    all: ['workspace-items'] as const,
    list: (filters?: Record<string, string>) => [...queryKeys.workspaceItems.all, 'list', filters] as const,
    detail: (id: string) => [...queryKeys.workspaceItems.all, 'detail', id] as const,
    actionability: (id: string) => [...queryKeys.workspaceItems.all, 'actionability', id] as const,
    commitments: (id: string) => [...queryKeys.workspaceItems.all, 'commitments', id] as const,
  },
  commitments: {
    all: ['commitments'] as const,  
    list: (filters?: Record<string, string>) => [...queryKeys.commitments.all, 'list', filters] as const,
    detail: (id: string) => [...queryKeys.commitments.all, 'detail', id] as const,
  },
  timeline: {
    all: ['timeline'] as const,
    full: (sortBy?: string, page?: number) => [...queryKeys.timeline.all, 'full', sortBy, page] as const,
    category: (category: string, sortBy?: string, page?: number) =>
      [...queryKeys.timeline.all, 'category', category, sortBy, page] as const,
  },
}

export const routes = {
  landing: '/',
  overview: '/app',
  info: '/app/inbox',
  commitments: '/app/commitments',
  opportunities: '/app/opportunities',
  timeline: '/app/timeline',
  itemDetail: (id: string) => `/app/items/${id}`,
} as const

export const itemTypeLabels: Record<WorkspaceItemType, string> = {
  information: 'Information',
  opportunity: 'Opportunity',
  event: 'Event',
  announcement: 'Announcement',
}

export const itemStatusLabels: Record<WorkspaceItemStatus, string> = {
  open: 'Open',
  closed: 'Closed',
  upcoming: 'Upcoming',
  active: 'Active',
  expired: 'Expired',
}

export const priorityLabels: Record<Priority, string> = {
  urgent: 'Urgent',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

export const commitmentStatusLabels: Record<CommitmentStatus, string> = {
  not_started: 'Not Started',
  in_progress: 'In Progress',
  completed: 'Completed',
  dismissed: 'Dismissed',
}

/** Turns a label map into the option list <Select> takes, keeping the key type. */
export function labelOptions<T extends string>(labels: Record<T, string>): { value: T; label: string }[] {
  return (Object.keys(labels) as T[]).map((value) => ({ value, label: labels[value] }))
}
