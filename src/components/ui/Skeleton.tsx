export function Skeleton({
  variant = 'line',
  className,
}: {
  variant?: 'line' | 'title' | 'image'
  className?: string
}) {
  return <span className={`sk-skeleton sk-skeleton--${variant}${className ? ` ${className}` : ''}`} aria-hidden="true" />
}
