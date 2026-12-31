import {
  formatItemPrice,
  type DigitalMenuCategory,
  type DigitalMenuItem,
} from '../../data/digitalMenu'

export function MenuProductCard({
  item,
  category,
  onSelect,
}: {
  item: DigitalMenuItem
  category?: DigitalMenuCategory
  onSelect: (item: DigitalMenuItem, trigger: HTMLButtonElement) => void
}) {
  return (
    <article className="dm-card">
      <button
        type="button"
        className="dm-card__button"
        onClick={event => onSelect(item, event.currentTarget)}
        aria-label={`View details for ${item.name}, ${formatItemPrice(item)}`}
      >
        <div className="dm-card__top">
          <div className="dm-card__meta">
            <span className="t-label dm-card__category">{category?.label ?? item.group}</span>
            {item.starred && (
              <span className="dm-card__star" title="Starred in printed menu PDF">
                <span aria-hidden="true">★</span>
                <span className="sr-only">Starred in menu PDF</span>
              </span>
            )}
          </div>
          <span className="t-price dm-card__price">{formatItemPrice(item)}</span>
        </div>

        <h3 className="dm-card__title">{item.name}</h3>

        {item.variants && item.variants.length > 0 && (
          <p className="dm-card__hint t-caption">
            {item.variants.map(v => `${v.label}`).join(' · ')}
          </p>
        )}

        <span className="dm-card__action t-caption" aria-hidden="true">
          Details <span className="link-arrow">↗</span>
        </span>
      </button>
    </article>
  )
}
