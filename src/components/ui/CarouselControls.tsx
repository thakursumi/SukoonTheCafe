import { Button } from './Button'

export function CarouselControls({
  count,
  activeIndex,
  onPrev,
  onNext,
  onSelect,
  canPrev = true,
  canNext = true,
  label = 'Slide controls',
}: {
  count: number
  activeIndex: number
  onPrev: () => void
  onNext: () => void
  onSelect: (index: number) => void
  canPrev?: boolean
  canNext?: boolean
  label?: string
}) {
  return (
    <div className="sk-carousel-controls" role="group" aria-label={label}>
      <Button variant="icon" onClick={onPrev} disabled={!canPrev} aria-label="Previous slide">
        <span aria-hidden="true">←</span>
      </Button>
      <div className="sk-carousel-dots" role="tablist" aria-label="Slide pagination">
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            className="sk-carousel-dot"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => onSelect(index)}
          />
        ))}
      </div>
      <Button variant="icon" onClick={onNext} disabled={!canNext} aria-label="Next slide">
        <span aria-hidden="true">→</span>
      </Button>
    </div>
  )
}
