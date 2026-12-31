import { useState } from 'react'

export function Emblem() {
  const [available, setAvailable] = useState(true)
  if (available) {
    return (
      <img
        className="emblem"
        width="54"
        height="54"
        src="/media/emblem.webp"
        alt=""
        onError={() => setAvailable(false)}
      />
    )
  }
  return (
    <span className="emblem emblem-text" lang="hi" aria-hidden="true">
      सुकून
    </span>
  )
}
