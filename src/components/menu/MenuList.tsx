import { menuHighlights, type MenuItem } from '../../../shared/types'

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function MenuList({ items, compact = false }: { items: MenuItem[]; compact?: boolean }) {
  const categories = new Map<string, MenuItem[]>()
  for (const item of items) {
    const entries = categories.get(item.category)
    if (entries) entries.push(item)
    else categories.set(item.category, [item])
  }

  if (compact) {
    return (
      <ul className="highlight-list">
        {menuHighlights.flatMap(key => {
          const item = items.find(entry => entry.key === key)
          return item
            ? [
                <li key={key}>
                  <span>{item.name}</span>
                  <span className="flourish" aria-hidden="true">✦</span>
                </li>,
              ]
            : []
        })}
      </ul>
    )
  }

  if (!items.length) return <p>Menu details will be added here.</p>

  return (
    <>
      <nav aria-label="Menu categories" className="category-links">
        {[...categories.keys()].map((name, index) => (
          <a key={name} href={'#category-' + index}>
            {name}
          </a>
        ))}
      </nav>
      <div className="menu-categories">
        {[...categories.entries()].map(([name, entries], index) => (
          <section key={name} id={'category-' + index} className="menu-category">
            <h2>{name}</h2>
            <ul>
              {entries.map(item => (
                <li key={item.key}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                  {item.priceVerified && item.priceInPaise !== undefined && (
                    <span>{rupees.format(item.priceInPaise / 100)}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
