import type { ReactNode } from 'react'

export type BadgeTone = 'neutral' | 'olive' | 'success' | 'warning' | 'error'

export function StatusBadge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`sk-badge sk-badge--${tone}`}>{children}</span>
}
