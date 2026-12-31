import type { ReactNode } from 'react'

export function SectionHeading({
  eyebrow,
  title,
  lead,
  level = 2,
  align = 'left',
  id,
  className,
}: {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  level?: 1 | 2 | 3
  align?: 'left' | 'center'
  id?: string
  className?: string
}) {
  const Heading = `h${level}` as const
  const classes = [
    'sk-section-heading',
    align === 'center' ? 'sk-section-heading--center' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <div className={classes}>
      {eyebrow && <span className="t-label sk-section-heading__eyebrow">{eyebrow}</span>}
      <Heading id={id}>{title}</Heading>
      {lead && <p className="sk-section-heading__lead">{lead}</p>}
    </div>
  )
}
