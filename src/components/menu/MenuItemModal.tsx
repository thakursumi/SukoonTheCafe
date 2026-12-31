import { useEffect, useRef } from 'react'
import {
  formatINR,
  formatItemPrice,
  type DigitalMenuCategory,
  type DigitalMenuItem,
} from '../../data/digitalMenu'
import { MENU_PDF_URL, routes } from '../../data/routes'
import { ButtonLink, ExternalButtonLink } from '../ui/Button'

export function MenuItemModal({
  item,
  category,
  onClose,
}: {
  item: DigitalMenuItem | null
  category?: DigitalMenuCategory
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (item) {
      if (!dialog.open) dialog.showModal()
      document.body.style.overflow = 'hidden'
    } else {
      if (dialog.open) dialog.close()
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [item])

  return (
    <dialog
      ref={dialogRef}
      className="dm-modal"
      aria-labelledby={item ? 'dm-modal-title' : undefined}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      {item && (
        <div className="dm-modal__shell">
          <div className="dm-modal__header">
            <span className="t-label dm-modal__eyebrow">
              {category?.label ?? item.group} &middot; PDF p.{category?.pdfPage ?? '—'}
            </span>
            <button
              type="button"
              className="dm-modal__close"
              aria-label="Close item details"
              onClick={onClose}
            >
              ×
            </button>
          </div>

          {category?.visual && (
            <figure className="dm-modal__media">
              <picture>
                <source type="image/avif" srcSet={category.visual.avifSrcSet} sizes="(max-width: 600px) 92vw, 520px" />
                <source type="image/webp" srcSet={category.visual.webpSrcSet} sizes="(max-width: 600px) 92vw, 520px" />
                <img
                  src={category.visual.fallback}
                  alt={category.visual.alt}
                  width={category.visual.width}
                  height={category.visual.height}
                />
              </picture>
              <figcaption className="t-caption">
                {category.visual.caption} (category still, not dish&#8209;specific)
              </figcaption>
            </figure>
          )}

          <div className="dm-modal__body">
            <div className="dm-modal__title-row">
              <h2 id="dm-modal-title" className="dm-modal__title">{item.name}</h2>
              <span className="t-price dm-modal__price">{formatItemPrice(item)}</span>
            </div>

            {item.starred && (
              <p className="dm-modal__star t-caption">
                <span aria-hidden="true">★</span> Marked with a star in the printed Sukoon menu PDF.
              </p>
            )}

            <p className="dm-modal__summary t-body-sm">
              {item.verifiedNote ?? category?.summary ?? 'Available as listed in the official Sukoon menu PDF.'}
            </p>

            {item.variants && item.variants.length > 0 && (
              <div className="dm-modal__block">
                <h3 className="t-label dm-modal__subhead">Available Sizes</h3>
                <ul className="dm-modal__list">
                  {item.variants.map(variant => (
                    <li key={variant.label}>
                      <span>{variant.label}</span>
                      <span className="t-price">{formatINR(variant.priceInPaise)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {category?.addOns && category.addOns.length > 0 && (
              <div className="dm-modal__block">
                <h3 className="t-label dm-modal__subhead">Optional Add-Ons (category PDF listing)</h3>
                <ul className="dm-modal__list">
                  {category.addOns.map(addOn => (
                    <li key={addOn.name}>
                      <span>{addOn.name}</span>
                      <span className="t-price">+{formatINR(addOn.priceInPaise)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="dm-modal__disclosure t-caption">
              Prices reflect the official Sukoon The Cafe menu PDF. Taxes, dietary/allergen details, and branch availability should be confirmed directly at the café.
            </p>

            <div className="dm-modal__actions">
              <ButtonLink to={routes.outlets} variant="primary" onClick={onClose}>
                <span>Find a Café</span>
                <span className="link-arrow" aria-hidden="true">↗</span>
              </ButtonLink>
              <ExternalButtonLink href={MENU_PDF_URL} variant="outline">
                Full Menu PDF
              </ExternalButtonLink>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
