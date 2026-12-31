import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface TabItem {
  id: string
  label: string
  content: ReactNode
}

export function Tabs({
  items,
  defaultTabId,
  label,
  className,
}: {
  items: TabItem[]
  defaultTabId?: string
  label: string
  className?: string
}) {
  const prefix = useId()
  const [activeId, setActiveId] = useState(defaultTabId ?? items[0]?.id ?? '')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % items.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + items.length) % items.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = items.length - 1
    if (nextIndex === -1) return
    event.preventDefault()
    const target = items[nextIndex]
    setActiveId(target.id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div className={className}>
      <div className="sk-tabs__list" role="tablist" aria-label={label}>
        {items.map((item, index) => {
          const selected = item.id === activeId
          return (
            <button
              key={item.id}
              id={`${prefix}-tab-${item.id}`}
              ref={element => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              className="sk-tabs__tab t-nav"
              aria-selected={selected}
              aria-controls={`${prefix}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(item.id)}
              onKeyDown={event => onKeyDown(event, index)}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      {items.map(item => {
        const selected = item.id === activeId
        return (
          <div
            key={item.id}
            id={`${prefix}-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`${prefix}-tab-${item.id}`}
            className="sk-tabs__panel"
            hidden={!selected}
          >
            {item.content}
          </div>
        )
      })}
    </div>
  )
}
