import type { ReactNode } from 'react'

export function PageShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="paper inner-page">
      <div className="wrap">
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}
