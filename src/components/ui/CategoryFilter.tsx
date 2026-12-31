export interface FilterOption {
  value: string
  label: string
}

export function CategoryFilter({
  options,
  value,
  onChange,
  label = 'Filter categories',
}: {
  options: FilterOption[]
  value: string
  onChange: (nextValue: string) => void
  label?: string
}) {
  return (
    <div className="sk-filter-bar" role="group" aria-label={label}>
      {options.map(option => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            className="sk-filter-chip"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
