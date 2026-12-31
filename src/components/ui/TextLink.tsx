import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function TextLink({
  to,
  children,
  className,
}: {
  to: string
  children: ReactNode
  className?: string
}) {
  return (
    <Link className={className ? `text-link ${className}` : 'text-link'} to={to}>
      <span>{children}</span>
      <span className="link-arrow" aria-hidden="true">↗</span>
    </Link>
  )
}

export function ExternalLink({
  href,
  children,
  className,
  showArrow = true,
}: {
  href: string
  children: ReactNode
  className?: string
  showArrow?: boolean
}) {
  return (
    <a
      className={className ? `text-link ${className}` : 'text-link'}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{children}</span>
      {showArrow && <span className="link-arrow" aria-hidden="true">↗</span>}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
