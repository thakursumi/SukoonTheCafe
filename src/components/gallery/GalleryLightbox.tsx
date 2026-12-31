import { useEffect, useRef, useState, type TouchEvent } from 'react'
import type { GalleryEntry } from '../../data/gallery'

export function GalleryLightbox({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}: {
  items: readonly GalleryEntry[]
  activeIndex: number | null
  onChangeIndex: (index: number) => void
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const [imgState, setImgState] = useState<'loading' | 'ready' | 'error'>('loading')

  const active = activeIndex !== null ? items[activeIndex] ?? null : null

  useEffect(() => {
    setZoomed(false)
    setImgState('loading')
  }, [active?.id])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (activeIndex !== null && active) {
      if (!dialog.open) dialog.showModal()
      document.body.style.overflow = 'hidden'
    } else {
      if (dialog.open) dialog.close()
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [activeIndex, active])

  // Keyboard navigation: ArrowLeft / ArrowRight / z (zoom)
  useEffect(() => {
    if (activeIndex === null || !items.length) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onChangeIndex((activeIndex + 1) % items.length)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onChangeIndex((activeIndex - 1 + items.length) % items.length)
      } else if (event.key.toLowerCase() === 'z') {
        setZoomed(prev => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, items.length, onChangeIndex])

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null || activeIndex === null || items.length < 2) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 48) return
    if (delta < 0) onChangeIndex((activeIndex + 1) % items.length)
    else onChangeIndex((activeIndex - 1 + items.length) % items.length)
  }

  const counterText =
    activeIndex !== null
      ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`
      : ''

  return (
    <dialog
      ref={dialogRef}
      className="gal-lightbox"
      aria-label={active ? `Viewing ${active.title}` : 'Gallery fullscreen viewer'}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      {active && activeIndex !== null && (
        <div className="gal-lightbox__shell">
          <div className="gal-lightbox__topbar">
            <div className="gal-lightbox__meta">
              <span className="gal-lightbox__count t-label" aria-live="polite">
                {counterText}
              </span>
              <span className={`gal-badge gal-badge--${active.provenance}`}>
                {active.provenanceLabel}
              </span>
            </div>

            <div className="gal-lightbox__top-actions">
              <button
                type="button"
                className="gal-lb-btn"
                aria-pressed={zoomed}
                aria-label={zoomed ? 'Reset image zoom' : 'Zoom in image'}
                onClick={() => setZoomed(prev => !prev)}
              >
                {zoomed ? '1×' : 'Zoom +'}
              </button>
              <button
                type="button"
                className="gal-lb-btn gal-lb-btn--close"
                aria-label="Close gallery viewer"
                onClick={onClose}
              >
                Close <span aria-hidden="true">×</span>
              </button>
            </div>
          </div>

          <div
            className={`gal-lightbox__stage${zoomed ? ' is-zoomed' : ''}`}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {imgState === 'loading' && (
              <span className="gal-lightbox__loading t-caption" aria-hidden="true">
                Loading photograph…
              </span>
            )}
            {imgState === 'error' ? (
              <div className="gal-lightbox__error" role="alert">
                <p className="t-body">This image could not be loaded right now.</p>
                <p className="t-caption">{active.caption}</p>
              </div>
            ) : (
              <picture>
                {active.avifSrc && <source type="image/avif" srcSet={active.avifSrc} />}
                <img
                  key={active.id}
                  src={active.src}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  className={imgState === 'ready' ? 'gal-lightbox__img is-ready' : 'gal-lightbox__img'}
                  onLoad={() => setImgState('ready')}
                  onError={() => setImgState('error')}
                  onClick={() => setZoomed(prev => !prev)}
                  ref={el => {
                    if (el?.complete && el.naturalWidth > 0 && imgState !== 'ready') {
                      setImgState('ready')
                    }
                  }}
                />
              </picture>
            )}
          </div>

          <div className="gal-lightbox__footer">
            <div className="gal-lightbox__caption-wrap">
              <p className="gal-lightbox__title">{active.title}</p>
              <p className="gal-lightbox__caption t-caption">{active.caption}</p>
            </div>

            {items.length > 1 && (
              <div className="gal-lightbox__nav">
                <button
                  type="button"
                  className="gal-lb-btn"
                  aria-label="Previous image"
                  onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="gal-lb-btn"
                  aria-label="Next image"
                  onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}
