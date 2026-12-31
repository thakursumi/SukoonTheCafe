import * as THREE from 'three'

const cream = '#f4e4ca'
const coffee = '#382319'
const caramel = '#a67350'
const ceramic = '#d6a780'
const glaze = '#edc6a1'
const surfaceY = 0.915

export interface CupSceneOptions {
  onContextLost?: () => void
  onContextRestored?: () => void
  lowPower?: boolean
}

export interface CupSceneController {
  resize: (width: number, height: number) => void
  render: (progress: number) => void
  isLost: () => boolean
  dispose: () => void
}

/**
 * Legacy optional 3D ceramic cup scene — NOT imported by the Phase 04 editorial hero
 * (excluded from production bundle). Hardened with safe initialization, context-loss
 * handling, mobile pixel-ratio caps, and full GPU resource disposal.
 */
export function createCupScene(canvas: HTMLCanvasElement, options: CupSceneOptions = {}): CupSceneController | null {
  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !options.lowPower,
      alpha: true,
      powerPreference: 'low-power',
      failIfMajorPerformanceCaveat: false,
    })
  } catch {
    return null
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.setClearColor(cream, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(33, 1, 0.008, 32)
  const cup = new THREE.Group()
  scene.add(cup)

  const segments = options.lowPower ? 48 : 96
  const material = (color: string) => new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
  const mesh = (geometry: THREE.BufferGeometry, color: string) => {
    const result = new THREE.Mesh(geometry, material(color))
    cup.add(result)
    return result
  }
  const lathe = (points: number[][], color: string) =>
    mesh(new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments), color)

  lathe([[0.01, 0.06], [0.44, 0.06], [0.57, 0.09], [0.65, 0.17], [0.72, 0.31], [0.77, 0.49], [0.8, 0.72], [0.81, 0.98]], ceramic)
  lathe([[0.48, 0.06], [0.56, 0.09], [0.63, 0.155], [0.695, 0.255]], caramel)
  lathe([[0.735, 0.80], [0.757, 0.93], [0.761, 0.98]], glaze)

  const rim = mesh(new THREE.TorusGeometry(0.784, 0.025, 12, segments), '#efd3b3')
  rim.rotation.x = Math.PI / 2
  rim.position.y = 0.98

  const handleCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(0.77, 0.83, 0),
    new THREE.Vector3(1.63, 0.98, 0),
    new THREE.Vector3(1.52, 0.32, 0),
    new THREE.Vector3(0.70, 0.31, 0),
  )
  mesh(new THREE.TubeGeometry(handleCurve, options.lowPower ? 32 : 64, 0.079, 12, false), caramel)
  const handleGlaze = mesh(new THREE.TubeGeometry(handleCurve, options.lowPower ? 32 : 64, 0.059, 10, false), ceramic)
  handleGlaze.position.z = 0.034

  const coffeeDisk = mesh(new THREE.CircleGeometry(0.765, segments), coffee)
  coffeeDisk.rotation.x = -Math.PI / 2
  coffeeDisk.position.y = surfaceY

  const ripple = mesh(new THREE.RingGeometry(0.43, 0.439, segments), '#936044')
  ripple.rotation.x = -Math.PI / 2
  ripple.position.y = surfaceY + 0.002
  ripple.material.transparent = true
  ripple.material.depthWrite = false

  const shadow = mesh(new THREE.CircleGeometry(1, Math.min(80, segments)), '#a66d48')
  shadow.rotation.x = -Math.PI / 2
  shadow.scale.set(1.16, 0.63, 1)
  shadow.position.set(0.13, 0.001, 0)
  shadow.material.transparent = true
  shadow.material.opacity = 0.16
  shadow.material.depthWrite = false

  const ease = (from: number, to: number, progress: number) => {
    const x = THREE.MathUtils.clamp((progress - from) / (to - from), 0, 1)
    return x * x * x * (x * (x * 6 - 15) + 10)
  }

  let disposed = false
  let contextLost = false

  const handleContextLost = (event: Event) => {
    event.preventDefault()
    contextLost = true
    options.onContextLost?.()
  }

  const handleContextRestored = () => {
    contextLost = false
    options.onContextRestored?.()
  }

  canvas.addEventListener('webglcontextlost', handleContextLost, false)
  canvas.addEventListener('webglcontextrestored', handleContextRestored, false)

  function render(p: number) {
    if (disposed || contextLost) return
    const narrow = Math.max(1, 0.85 / camera.aspect)
    const establish = ease(0, 0.27, p)
    const arc = ease(0.075, 0.565, p) * Math.PI / 2
    const drive = ease(0.35, 0.96, p)
    const radius = THREE.MathUtils.lerp(6.7 * narrow, -0.075, drive) - 0.24 * establish * (1 - drive)
    const targetY = THREE.MathUtils.lerp(1.20, surfaceY - 0.35, ease(0.01, 0.48, p))
    const eyeY = surfaceY + Math.sin(arc) * radius - 0.105 * (1 - ease(0, 0.35, p))
    const x = 0.18 * (1 - ease(0.07, 0.5, p))
    camera.position.set(x, eyeY, Math.cos(arc) * Math.max(0, radius))
    camera.up.set(0, Math.cos(arc), -Math.sin(arc))
    camera.lookAt(x, targetY, 0)
    ripple.material.opacity = 0.50 * ease(0.54, 0.65, p) * (1 - ease(0.65, 0.79, p))
    ripple.scale.setScalar(0.70 + 0.85 * ease(0.54, 0.79, p))
    renderer.render(scene, camera)
  }

  return {
    resize(width: number, height: number) {
      if (disposed || contextLost || width <= 0 || height <= 0) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      const maxDpr = options.lowPower || width <= 720 ? 1 : 1.5
      const pixelCap = Math.sqrt(1_250_000 / (width * height))
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr, pixelCap))
      renderer.setSize(width, height, false)
    },
    render,
    isLost: () => contextLost,
    dispose() {
      if (disposed) return
      disposed = true
      canvas.removeEventListener('webglcontextlost', handleContextLost, false)
      canvas.removeEventListener('webglcontextrestored', handleContextRestored, false)
      cup.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          if (Array.isArray(object.material)) {
            object.material.forEach(mat => mat.dispose())
          } else {
            object.material.dispose()
          }
        }
      })
      renderer.dispose()
    },
  }
}
