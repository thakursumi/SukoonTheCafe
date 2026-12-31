export function LoadingState({ label = 'Loading page…' }: { label?: string }) {
  return (
    <section className="paper inner-page loading-state" role="status" aria-live="polite">
      <div className="wrap">
        <p className="reading">{label}</p>
      </div>
    </section>
  )
}
