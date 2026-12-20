import { Select } from '@/components/ui/Select'
import { commitmentStatusLabels, labelOptions } from '@/lib/constants'
import type { CommitmentStatus } from '@/types/commitment'

interface CommitmentStatusToggleProps {
  status: CommitmentStatus
  onChange: (status: CommitmentStatus) => void
  disabled?: boolean
}

const options = labelOptions(commitmentStatusLabels)

export function CommitmentStatusToggle({ status, onChange, disabled }: CommitmentStatusToggleProps) {
  return (
    <Select
      value={status}
      onChange={onChange}
      options={options}
      className={disabled ? 'opacity-50 pointer-events-none' : ''}
    />
  )
}
