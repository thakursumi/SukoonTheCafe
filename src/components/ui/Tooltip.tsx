import { useId, useState, type ReactNode } from 'react'

export function Tooltip({ content, children }: { content: string; children: ReactNode }) {
  const id = useId()
  const [visible, setVisible] = useState(false)

  return (
    <span
      className="sk-tooltip"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
      onKeyDown={event => {
        if (event.key === 'Escape') setVisible(false)
      }}
      aria-describedby={visible ? id : undefined}
    >
      {children}
      {visible && (
        <span id={id} role="tooltip" className="sk-tooltip__bubble">
          {content}
        </span>
      )}
    </span>
  )
}
