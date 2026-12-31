import type { ReactNode } from 'react'

export function StateNotice({
  title,
  description,
  tone = 'empty',
  action,
}: {
  title: string
  description: string
  tone?: 'empty' | 'error'
  action?: ReactNode
}) {
  return (
    <div
      className={tone === 'error' ? 'sk-state sk-state--error' : 'sk-state'}
      role={tone === 'error' ? 'alert' : 'status'}
    >
      <h3>{title}</h3>
      <p className="t-body-sm">{description}</p>
      {action}
    </div>
  )
}
