import { useState, type CSSProperties } from 'react'
import { useReveal } from '../../lib/useReveal'
import { ArchFrame, SteamWisp } from '../ui/BrandGraphics'

interface CraftStep {
  key: string
  num: string
  title: string
  detail: string
  image: {
    avif?: string
    webp: string
    alt: string
    width: number
    height: number
    credit: string
    objectPosition?: string
    zoom?: boolean
  }
}

const craftSteps: readonly CraftStep[] = [
  {
    key: 'beans',
    num: '01',
    title: 'Coffee beans',
    detail: 'Prepared fresh behind the bar for every service — setting the tone for comfort and aroma.',
    image: {
      avif: '/media/coffee/roasted-beans-760.avif',
      webp: '/media/coffee/roasted-beans-760.webp',
      alt: 'Overhead close-up of whole roasted coffee beans scattered across natural linen in warm sunlight',
      width: 760,
      height: 950,
      credit: 'Beverage craft visual',
    },
  },
  {
    key: 'prep',
    num: '02',
    title: 'Preparation & grind',
    detail: 'Measured carefully at the counter so each drink begins with calm precision.',
    image: {
      avif: '/media/counter.avif',
      webp: '/media/counter.webp',
      alt: 'The Sukoon coffee counter beneath woven pendant lamps with espresso machine and grinder',
      width: 749,
      height: 1024,
      credit: 'At Sukoon counter',
    },
  },
  {
    key: 'extraction',
    num: '03',
    title: 'Rich espresso pour',
    detail: 'Warm espresso layered slowly — whether crowned with velvety milk or poured over ice.',
    image: {
      avif: '/media/iced-latte-760.avif',
      webp: '/media/iced-latte-760.webp',
      alt: 'Layered espresso swirling smoothly into chilled creamy milk inside a ribbed glass',
      width: 760,
      height: 950,
      credit: 'Beverage craft visual',
    },
  },
  {
    key: 'cup',
    num: '04',
    title: 'Milk & ceramic finish',
    detail: 'Softly textured microfoam poured into warm stoneware, crowned with subtle steam.',
    image: {
      avif: '/media/hero-cup-mobile-756.avif',
      webp: '/media/hero-cup-mobile-756.webp',
      alt: 'Matte cream speckled ceramic cup filled with velvety microfoam rosetta latte art',
      width: 756,
      height: 756,
      credit: 'Beverage craft visual',
    },
  },
] as const

export function CraftStory() {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.12 })
  const [activeStep, setActiveStep] = useState(0)

  const current = craftSteps[activeStep]
  const progress = (activeStep + 1) / craftSteps.length

  return (
    <section
      ref={ref}
      className="home-band home-craft surface-espresso"
      aria-labelledby="craft-title"
      style={{ '--craft-progress': progress.toFixed(2) } as CSSProperties}
    >
      <div className="wrap">
        <div
          className={`home-craft__header motion-rise${visible ? ' is-visible' : ''}`}
          style={{ '--stagger-index': 0 } as CSSProperties}
        >
          <span className="t-label home-eyebrow home-eyebrow--inverse">The Slow Ritual</span>
          <h2 id="craft-title" className="home-section-title home-section-title--inverse">
            Crafted with patience, served warm.
          </h2>
        </div>

        <div className="home-craft__grid">
          <div className={`home-craft__visual motion-curtain${visible ? ' is-visible' : ''}`}>
            <ArchFrame double className="home-craft__arch">
              {craftSteps.map((step, index) => (
                <picture
                  key={step.key}
                  className={[
                    'home-craft__slide',
                    index === activeStep ? 'is-active' : '',
                    step.image.zoom ? 'home-craft__slide--zoom' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-hidden={index !== activeStep}
                >
                  {step.image.avif && <source type="image/avif" srcSet={step.image.avif} />}
                  <source type="image/webp" srcSet={step.image.webp} />
                  <img
                    src={step.image.webp}
                    alt={step.image.alt}
                    width={step.image.width}
                    height={step.image.height}
                    loading="lazy"
                    decoding="async"
                    style={step.image.objectPosition ? { objectPosition: step.image.objectPosition } : undefined}
                  />
                </picture>
              ))}
              <span className="home-craft__steam" aria-hidden="true">
                <SteamWisp size={34} />
              </span>
            </ArchFrame>
            <p className="t-caption home-craft__caption">
              {current.num} / 0{craftSteps.length} &middot; {current.image.credit}
            </p>
          </div>

          <div className="home-craft__steps">
            <span className="home-craft__progress-track" aria-hidden="true">
              <span className="home-craft__progress-fill" />
            </span>

            <ol className="home-craft__list">
              {craftSteps.map((step, index) => {
                const isActive = index === activeStep
                return (
                  <li
                    key={step.key}
                    className={`home-craft__item${isActive ? ' is-active' : ''}`}
                  >
                    <button
                      type="button"
                      className="home-craft__trigger"
                      aria-pressed={isActive}
                      onClick={() => setActiveStep(index)}
                      onMouseEnter={() => setActiveStep(index)}
                    >
                      <span className="t-label home-craft__num">{step.num}</span>
                      <span className="home-craft__item-copy">
                        <span className="home-craft__item-title">{step.title}</span>
                        <span className="home-craft__item-detail">{step.detail}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
