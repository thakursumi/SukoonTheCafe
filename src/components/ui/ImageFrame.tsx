import { useState } from 'react'

export type ImageRatio = 'hero' | 'wide' | 'landscape' | 'editorial' | 'square' | 'portrait' | 'arch'

export function ImageFrame({
  src,
  alt,
  width,
  height,
  ratio = 'portrait',
  loading = 'lazy',
  zoomOnHover = false,
  className,
}: {
  src: string
  alt: string
  width: number
  height: number
  ratio?: ImageRatio
  loading?: 'lazy' | 'eager'
  zoomOnHover?: boolean
  className?: string
}) {
  const [loaded, setLoaded] = useState(false)
  const classes = [
    'sk-image-frame',
    `sk-image-frame--${ratio}`,
    loaded ? 'is-loaded' : '',
    zoomOnHover ? 'motion-img-zoom' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={element => {
          if (element?.complete && element.naturalWidth > 0 && !loaded) {
            setLoaded(true)
          }
        }}
      />
    </span>
  )
}
