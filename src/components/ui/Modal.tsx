import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Button } from './Button'

export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    else if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="sk-modal"
      aria-labelledby={titleId}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      {open && (
        <>
          <div className="sk-modal__header">
            <h3 id={titleId}>{title}</h3>
            <Button variant="outline" size="sm" onClick={onClose}>
              <span>Close</span>
              <span aria-hidden="true">×</span>
            </Button>
          </div>
          <div className="sk-modal__body">{children}</div>
        </>
      )}
    </dialog>
  )
}
