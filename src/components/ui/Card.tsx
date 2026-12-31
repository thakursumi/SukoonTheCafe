import type { ReactNode } from 'react'

export type CardVariant =
  | 'product'
  | 'bestseller'
  | 'category'
  | 'outlet'
  | 'experience'
  | 'gallery'
  | 'testimonial'

export function Card({
  variant = 'product',
  flush = false,
  interactive = false,
  className,
  children,
}: {
  variant?: CardVariant
  flush?: boolean
  interactive?: boolean
  className?: string
  children: ReactNode
}) {
  const classes = [
    'sk-card',
    `sk-card--${variant}`,
    flush ? 'sk-card--flush' : '',
    interactive ? 'motion-lift' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
  return <article className={classes}>{children}</article>
}

export function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ? `sk-card__body ${className}` : 'sk-card__body'}>{children}</div>
}

export function CardMeta({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className ? `sk-card__meta ${className}` : 'sk-card__meta'}>{children}</div>
}
