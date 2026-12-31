export interface WebGLCapabilities {
  available: boolean
  version: 0 | 1 | 2
  lowPower: boolean
}

export function detectWebGLCapabilities(): WebGLCapabilities {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { available: false, version: 0, lowPower: true }
  }
  const lowPower =
    window.innerWidth <= 720 ||
    (typeof navigator !== 'undefined' && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4)

  try {
    if (!window.WebGLRenderingContext) {
      return { available: false, version: 0, lowPower }
    }
    const probe = document.createElement('canvas')
    const attributes: WebGLContextAttributes = {
      alpha: true,
      antialias: !lowPower,
      powerPreference: 'low-power',
      failIfMajorPerformanceCaveat: false,
    }
    const gl2 = probe.getContext('webgl2', attributes) as WebGL2RenderingContext | null
    if (gl2) {
      gl2.getExtension('WEBGL_lose_context')?.loseContext()
      return { available: true, version: 2, lowPower }
    }
    const gl1 =
      (probe.getContext('webgl', attributes) as WebGLRenderingContext | null) ||
      (probe.getContext('experimental-webgl', attributes) as WebGLRenderingContext | null)
    if (gl1) {
      gl1.getExtension('WEBGL_lose_context')?.loseContext()
      return { available: true, version: 1, lowPower }
    }
    return { available: false, version: 0, lowPower }
  } catch {
    return { available: false, version: 0, lowPower }
  }
}

export function isWebGLAvailable(): boolean {
  return detectWebGLCapabilities().available
}
