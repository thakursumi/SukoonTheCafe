import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './motion'

export function useReveal<T extends HTMLElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -40px 0px',
}: {
  threshold?: number
  rootMargin?: string
} = {}) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const element = ref.current
    if (!element || visible) return
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { threshold, rootMargin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, rootMargin, visible])

  return { ref, visible }
}
