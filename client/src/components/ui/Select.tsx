import type { ChangeEvent } from 'react'

interface SelectProps<T extends string> {
  value: T
  onChange: (value: T) => void
  options: readonly { value: T; label: string }[]
  className?: string
}

export function Select<T extends string>({ value, onChange, options, className = '' }: SelectProps<T>) {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    // Read the value back from the option list so the typed value survives the
    // DOM string, and a value that is not in the list never reaches the caller.
    const selected = options.find((option) => option.value === event.target.value)
    if (selected) onChange(selected.value)
  }

  return (
    <select
      value={value}
      onChange={handleChange}
      className={`rounded-lg border border-neutral-300 bg-white px-3 py-1.5 font-satoshi text-sm text-neutral-700 transition-colors focus:border-neutral-950 focus:outline-none focus:ring-1 focus:ring-neutral-950 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:focus:border-neutral-50 dark:focus:ring-neutral-50 ${className}`}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}
