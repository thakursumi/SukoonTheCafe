export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

export function subscribeReducedMotion(onChange: (reduced: boolean) => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {}
  const mq = window.matchMedia(REDUCED_MOTION_QUERY)
  const handler = (event: MediaQueryListEvent) => onChange(event.matches)
  mq.addEventListener('change', handler)
  return () => mq.removeEventListener('change', handler)
}

/**
 * Returns `'instant'` under prefers-reduced-motion, otherwise `'smooth'`.
 * Use for every programmatic scrollIntoView / scrollTo call.
 */
export function getScrollBehavior(): 'instant' | 'smooth' {
  return prefersReducedMotion() ? 'instant' : 'smooth'
}

export function scheduleRaf(callback: () => void): { run: () => void; cancel: () => void } {
  let frameId: number | null = null
  const run = () => {
    if (frameId !== null) return
    frameId = window.requestAnimationFrame(() => {
      frameId = null
      callback()
    })
  }
  const cancel = () => {
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId)
      frameId = null
    }
  }
  return { run, cancel }
}

/**
 * Centralized Sukoon motion tokens synchronized with `src/styles/tokens.css`.
 */
export const motionTokens = {
  durationInstant: 0.09,
  durationFast: 0.18,
  durationBase: 0.32,
  durationSlow: 0.56,
  durationEditorial: 0.78,
  staggerStepMs: 65,
  revealDistancePx: 20,
  easeEditorial: [0.22, 1, 0.36, 1] as const,
  easeGentle: [0.25, 0.46, 0.45, 0.94] as const,
  easeExit: [0.4, 0, 1, 1] as const,
} as const
