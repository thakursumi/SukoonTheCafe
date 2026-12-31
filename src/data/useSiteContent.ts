import { useEffect, useState } from 'react'
import { seed } from '../../shared/seed'
import type { PageContent } from '../../shared/types'

function isContentApiEnabled(): boolean {
  if (import.meta.env.VITE_ENABLE_API === 'true') return true
  if (typeof document === 'undefined') return false
  const marker = document.querySelector('meta[name="sukoon-content-api"]')
  return marker?.getAttribute('content') === 'enabled'
}

function isValidContentPayload(value: unknown): value is PageContent {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Record<string, unknown>
  return (
    Array.isArray(candidate.menu) &&
    Array.isArray(candidate.outlets) &&
    Array.isArray(candidate.gallery) &&
    (candidate.settings === null || typeof candidate.settings === 'object')
  )
}

export function useSiteContent(): PageContent {
  const [content, setContent] = useState<PageContent>(seed)

  useEffect(() => {
    if (!isContentApiEnabled()) return
    const controller = new AbortController()
    fetch('/api/content', { signal: controller.signal })
      .then(response => (response.ok ? response.json() : null))
      .then(result => {
        if (isValidContentPayload(result)) setContent(result)
      })
      .catch(() => {
        // Keep verified checked-in seed content when API is unreachable
      })
    return () => controller.abort()
  }, [])

  return content
}
