import { useEffect, useRef } from 'react'
import { REDUCED_MOTION_QUERY, scheduleRaf } from '../../lib/motion'
import { Cup } from '../ui/Cup'

export function PourStory() {
  const panel = useRef<HTMLElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const pourSource = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const story = panel.current
    const track = rail.current
    const source = pourSource.current
    if (!story || !track || !source) return

    const reduced = window.matchMedia(REDUCED_MOTION_QUERY)
    const masthead = document.querySelector('.masthead')

    const measure = () => {
      const { top, height } = story.getBoundingClientRect()
      const headerHeight = masthead?.clientHeight ?? 0
      const distance = Math.max(1, height - (window.innerHeight - headerHeight))
      const progress = Math.min(1, Math.max(0, (headerHeight - top) / distance))
      const pourSpace = track.getBoundingClientRect().bottom - source.getBoundingClientRect().top
      story.style.setProperty('--pour', String(progress))
      story.style.setProperty('--pour-space', `${pourSpace}px`)
    }

    const scheduled = scheduleRaf(measure)
    let listening = false

    const syncListeners = () => {
      if (reduced.matches) {
        if (listening) {
          window.removeEventListener('scroll', scheduled.run)
          window.removeEventListener('resize', scheduled.run)
          listening = false
        }
        scheduled.cancel()
        story.style.setProperty('--pour', '0')
        return
      }
      if (!listening) {
        window.addEventListener('scroll', scheduled.run, { passive: true })
        window.addEventListener('resize', scheduled.run, { passive: true })
        listening = true
      }
      measure()
    }

    syncListeners()
    reduced.addEventListener('change', syncListeners)
    return () => {
      reduced.removeEventListener('change', syncListeners)
      if (listening) {
        window.removeEventListener('scroll', scheduled.run)
        window.removeEventListener('resize', scheduled.run)
      }
      scheduled.cancel()
    }
  }, [])

  return (
    <section className="pour-story" ref={panel} aria-labelledby="pour-story-title">
      <div className="pour-rail" ref={rail} aria-hidden="true">
        <div className="pour-source" ref={pourSource}>
          <svg viewBox="0 0 100 110">
            <g stroke="var(--coffee)" strokeWidth="3" strokeLinejoin="round">
              <path d="M60 32q40-8 20 31l-7-6q16-19-9-14" fill="none" />
              <path d="m11 26 13 6 43-3-7 36H36L23 40Z" fill="var(--tan)" />
              <path d="m26 30 18-13 21 10Z" fill="var(--caramel)" />
              <path d="m38 65-10 25 41 1-10-26Z" fill="var(--tan)" />
              <path d="m43 34 4 27m2 9-4 16" fill="none" />
            </g>
          </svg>
          <span className="pour-stream" />
        </div>
        <Cup className="pour-cup" />
      </div>
      <div className="pour-copy">
        <h1 id="pour-story-title">A little room to unwind.</h1>
        <p>Sukoon The Cafe was created with the idea of offering more than just food and coffee — we wanted to create a space that feels warm, comforting, and peaceful in the middle of everyday chaos. Inspired by the meaning of “Sukoon,” every corner of our café is designed to help people slow down, relax, and enjoy moments that truly matter.</p>
        <p>From handcrafted coffees and refreshing mocktails to creamy pastas, indulgent waffles, pizzas, desserts, and comfort food favorites, every item on our menu is prepared with care, quality ingredients, and a touch of warmth. Whether it’s a quick coffee break, a peaceful solo evening, a work session, or long conversations with friends, Sukoon is built to be a place where memories are made naturally.</p>
        <p>Our cafés combine cozy interiors, aesthetic ambience, soothing music, and comforting flavors to create an experience that feels both modern and familiar. We believe cafés should not just serve food — they should create feelings, conversations, and moments people want to return to.</p>
        <p>As a growing café chain, Sukoon continues to bring the same warmth, comfort, and welcoming atmosphere across every location. No matter which Sukoon you visit, our goal remains the same — to serve comforting experiences, meaningful moments, and a little bit of peace in every sip and every bite.</p>
        <p className="pour-closing">At Sukoon, it’s never just about coffee.<br />It’s about comfort, conversations, and finding your little pause in the middle of life.</p>
      </div>
    </section>
  )
}
