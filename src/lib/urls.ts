export function isExternalHttpsUrl(url?: string): url is string {
  if (!url) return false
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' && parsed.origin !== window.location.origin
  } catch {
    return false
  }
}
