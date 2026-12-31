const marks = [
  ['Good coffee', 'M5 7Q3 4 6 4Q7 4 8 6Q10 3 12 5Q14 7 8 11Z'],
  ['Time to work', 'M4 6Q8 2 12 6M6 8Q8 6 10 8M8 10h.1'],
  ['Catch up', 'M5 6a1 1 0 1 0 .1 0M10 6a1 1 0 1 0 .1 0M4 10q1-4 3-1h2q2-3 3 1'],
  ['Share a bite', 'M5 4v3q1 2 2 0V4M6 8v4M10 4v8'],
  ['Quiet moments', 'M10 4Q4 5 6 10Q10 14 12 9Q8 10 10 4Z'],
] as const

export function CoffeeBreaks() {
  return (
    <section className="breaks wrap">
      <h2>What brings you in?</h2>
      <ul>
        {marks.map(([label, d]) => (
          <li key={label}>
            <svg width="15" height="15" viewBox="0 0 19 16" aria-hidden="true">
              <path d="M14 5q8-1 2 6h-2" fill="none" stroke="currentColor" />
              <circle cx="8" cy="8" r="7" fill="var(--caramel)" stroke="currentColor" />
              <path d={d} stroke="var(--cream)" fill="none" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}
