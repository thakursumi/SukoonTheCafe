import { useId } from 'react'

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search menu…',
  label = 'Search',
  id,
}: {
  value: string
  onChange: (nextValue: string) => void
  placeholder?: string
  label?: string
  id?: string
}) {
  const autoId = useId()
  const inputId = id ?? autoId

  return (
    <div className="sk-field">
      <label className="sr-only" htmlFor={inputId}>
        {label}
      </label>
      <div className="sk-search">
        <svg
          className="sk-search__icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
          <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <input
          id={inputId}
          type="search"
          className="sk-field__control"
          value={value}
          placeholder={placeholder}
          onChange={event => onChange(event.target.value)}
        />
        {value && (
          <button
            type="button"
            className="sk-search__clear"
            aria-label="Clear search"
            onClick={() => onChange('')}
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>
    </div>
  )
}
