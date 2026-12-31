import type { CSSProperties } from 'react'
import { routes } from '../../data/routes'
import { useReveal } from '../../lib/useReveal'
import { Divider } from '../ui/Divider'
import { TextLink } from '../ui/TextLink'

export function StoryPreview() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.14 })

  return (
    <section
      ref={ref}
      className="home-band home-story surface-light"
      aria-labelledby="story-preview-title"
    >
      <div className="wrap home-story__grid">
        <figure
          className={`home-story__media motion-curtain${visible ? ' is-visible' : ''}`}
        >
          <div className="home-story__frame">
            <picture>
              <source
                type="image/avif"
                srcSet="/media/story-sketch-640.avif 640w, /media/story-sketch-960.avif 960w"
                sizes="(min-width: 960px) 48vw, 92vw"
              />
              <source
                type="image/webp"
                srcSet="/media/story-sketch-640.webp 640w, /media/story-sketch-960.webp 960w"
                sizes="(min-width: 960px) 48vw, 92vw"
              />
              <img
                src="/media/story-sketch-960.webp"
                alt="Warm watercolor café illustration showing arched seating, woven pendant lamps, sunlit windows, and an espresso counter"
                width={960}
                height={640}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <figcaption className="t-caption home-story__caption">
            Editorial illustration &middot; Not a photograph of a specific outlet
          </figcaption>
        </figure>

        <div
          className={`home-story__copy motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 1 } as CSSProperties}
        >
          <span className="t-label home-eyebrow">Our Story</span>
          <h2 id="story-preview-title" className="home-section-title">
            More than coffee. A&nbsp;place to&nbsp;pause.
          </h2>
          <p className="t-body-lg home-story__lead">
            Sukoon The Cafe was created to offer something warm, comforting, and peaceful in the middle of everyday rush. Inspired by the meaning of &ldquo;Sukoon,&rdquo; every corner invites you to slow down and enjoy unhurried conversations.
          </p>
          <blockquote className="home-story__quote">
            &ldquo;At Sukoon, it&rsquo;s never just about coffee. It&rsquo;s about comfort, conversations, and finding your little pause.&rdquo;
          </blockquote>
          <Divider variant="sprig" className="home-story__divider" />
          <TextLink to={routes.story}>Read Our Story</TextLink>
        </div>
      </div>
    </section>
  )
}
