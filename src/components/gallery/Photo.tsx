import { useState } from 'react'
import type { GalleryImage } from '../../../shared/types'

const AVIF_SIBLINGS = new Set([
  '/media/window-seating.webp',
  '/media/counter.webp',
  '/media/coffee-wall.webp',
  '/media/storefront.webp',
])

export function getAvifSibling(src: string): string | undefined {
  return AVIF_SIBLINGS.has(src) ? src.replace(/\.webp$/, '.avif') : undefined
}

export function Photo({
  photo,
  loading = 'lazy',
}: {
  photo: GalleryImage
  loading?: 'lazy' | 'eager'
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const avifSrc = getAvifSibling(photo.src)

  if (failed) {
    return (
      <span className="photo-frame photo-frame--fallback" role="img" aria-label={photo.alt}>
        <span className="photo-frame__fallback-text t-caption">{photo.caption}</span>
      </span>
    )
  }

  return (
    <span className={loaded ? 'photo-frame is-loaded' : 'photo-frame'}>
      <picture>
        {avifSrc && <source type="image/avif" srcSet={avifSrc} />}
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          ref={element => {
            if (element?.complete && element.naturalWidth > 0 && !loaded) {
              setLoaded(true)
            }
          }}
        />
      </picture>
    </span>
  )
}
