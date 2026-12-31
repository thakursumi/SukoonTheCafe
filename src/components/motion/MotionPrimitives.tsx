import { useEffect, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { useReveal } from '../../lib/useReveal'

/**
 * Pauses infinite ambient CSS animations when the observed section is scrolled offscreen
 * or the browser tab is hidden — reducing unnecessary GPU/battery usage.
 */
export function useAmbientPause<T extends HTMLElement>(ref: RefObject<T | null>): boolean {
  const [active, setActive] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof document === 'undefined') return

    let inView = true
    const sync = () => setActive(inView && !document.hidden)

    let observer: IntersectionObserver | null = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting
          sync()
        },
        { threshold: 0.02 },
      )
      observer.observe(element)
    }

    document.addEventListener('visibilitychange', sync)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [ref])

  return active
}

export type RevealVariant = 'fade' | 'rise' | 'curtain'

export function Reveal({
  children,
  variant = 'rise',
  staggerIndex = 0,
  threshold = 0.08,
  className,
}: {
  children: ReactNode
  variant?: RevealVariant
  staggerIndex?: number
  threshold?: number
  className?: string
}) {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold })
  const classes = [`motion-${variant}`, visible ? 'is-visible' : '', className ?? '']
    .filter(Boolean)
    .join(' ')
  return (
    <div
      ref={ref}
      className={classes}
      style={{ '--stagger-index': staggerIndex } as CSSProperties}
    >
      {children}
    </div>
  )
}

/**
 * Editorial masked text reveal preserving full semantic text, selection, and screen readers.
 * Uses padding-bottom / negative margin-bottom so serif descenders are never clipped.
 */
export function TextReveal({
  children,
  delayMs = 0,
  className,
}: {
  children: ReactNode
  delayMs?: number
  className?: string
}) {
  const { ref, visible } = useReveal<HTMLSpanElement>({ threshold: 0.1 })
  return (
    <span
      ref={ref}
      className={className ? `motion-text-mask ${className}` : 'motion-text-mask'}
    >
      <span
        className={`motion-text-line${visible ? ' is-visible' : ''}`}
        style={{ transitionDelay: `${delayMs}ms` }}
      >
        {children}
      </span>
    </span>
  )
}

/**
 * Curtain-masked image reveal paired with a calm settle scale.
 * Zero layout shift: parent frame controls aspect ratio.
 */
export function ImageReveal({
  children,
  className,
  threshold = 0.08,
}: {
  children: ReactNode
  className?: string
  threshold?: number
}) {
  const { ref, visible } = useReveal<HTMLDivElement>({ threshold })
  const classes = ['motion-image-reveal', visible ? 'is-visible' : '', className ?? '']
    .filter(Boolean)
    .join(' ')
  return (
    <div ref={ref} className={classes}>
      {children}
    </div>
  )
}
