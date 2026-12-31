import { useId, useState, type ReactNode } from 'react'

export interface AccordionItem {
  id: string
  heading: ReactNode
  content: ReactNode
}

export function Accordion({
  items,
  defaultOpenId,
  multiple = false,
  className,
}: {
  items: AccordionItem[]
  defaultOpenId?: string
  multiple?: boolean
  className?: string
}) {
  const prefix = useId()
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenId ? [defaultOpenId] : [])

  const toggle = (id: string) => {
    setOpenIds(current => {
      const isOpen = current.includes(id)
      if (multiple) return isOpen ? current.filter(x => x !== id) : [...current, id]
      return isOpen ? [] : [id]
    })
  }

  return (
    <div className={className ? `sk-accordion ${className}` : 'sk-accordion'}>
      {items.map(item => {
        const isOpen = openIds.includes(item.id)
        const triggerId = `${prefix}-trigger-${item.id}`
        const panelId = `${prefix}-panel-${item.id}`
        return (
          <div className="sk-accordion__item" key={item.id}>
            <button
              id={triggerId}
              type="button"
              className="sk-accordion__trigger t-product"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
            >
              <span>{item.heading}</span>
              <span className="sk-accordion__icon" aria-hidden="true">+</span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className="motion-accordion-panel"
              data-open={isOpen}
              aria-hidden={!isOpen}
            >
              <div>
                <div className="sk-accordion__body">{item.content}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
