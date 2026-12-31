import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  formatCoords,
  getOutletOpenStatus,
  mergeCmsOutlet,
  OUTLETS,
  type EnrichedOutlet,
} from '../../data/outlets'
import { routes } from '../../data/routes'
import {
  CLIENT_CATEGORY_OPTIONS,
  CLIENT_LIMITS,
  RATING_LABELS,
  isEnquiryStatusCheckEnabled,
  validateContactForm,
  type ClientEnquiryCategory,
  type ClientOutletSlug,
  type ClientSubmissionType,
  type ContactFieldErrors,
  type ContactFormValues,
} from '../../lib/enquiryValidation'
import { useReveal } from '../../lib/useReveal'
import type { Outlet } from '../../../shared/types'
import { Accordion, type AccordionItem } from '../ui/Accordion'
import { Button, ButtonLink, ExternalButtonLink } from '../ui/Button'
import { Cup } from '../ui/Cup'
import { SelectField, TextAreaField, TextField } from '../ui/FormField'
import { StatusBadge } from '../ui/StatusBadge'
import { ExternalLink, TextLink } from '../ui/TextLink'

export function ContactHero({ onJumpToForm }: { onJumpToForm: (mode: ClientSubmissionType) => void }) {
  return (
    <section className="ct-hero paper" aria-labelledby="contact-hero-title">
      <div className="wrap ct-hero__grid">
        <div>
          <p className="t-label ct-eyebrow">Contact &amp; Enquiries</p>
          <h1 id="contact-hero-title" className="ct-hero__title">
            Good conversations <em>begin here.</em>
          </h1>
          <p className="ct-hero__lead">
            Questions about our menu, a visit to one of our cafés, or thoughts you would like to share from your table — choose a branch below or write to us directly.
          </p>
          <div className="ct-hero__actions">
            <Button variant="primary" onClick={() => onJumpToForm('enquiry')}>
              Submit an Enquiry
            </Button>
            <ButtonLink variant="outline" to={routes.outlets}>
              Find a Café
            </ButtonLink>
          </div>
        </div>

        <figure className="ct-hero__media">
          <div className="ct-hero__arch">
            <picture>
              <source srcSet="/media/window-seating.avif" type="image/avif" />
              <img
                src="/media/window-seating.webp"
                alt="Warm arched window seating inside Sukoon The Cafe"
                width={748}
                height={1024}
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>
          <figcaption className="t-caption ct-hero__caption">
            A quiet window seat at Sukoon The Cafe
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export function QuickContactCards({
  instagram,
  onSelectMode,
}: {
  instagram?: string
  onSelectMode: (mode: ClientSubmissionType) => void
}) {
  const { ref, visible } = useReveal<HTMLElement>({ threshold: 0.08 })
  const cards = [
    {
      index: '01',
      title: 'Online Enquiry',
      description: 'Write about the menu, an outlet visit, or a general question.',
      action: (
        <Button variant="outline" size="sm" onClick={() => onSelectMode('enquiry')}>
          Write to us
        </Button>
      ),
    },
    {
      index: '02',
      title: 'Customer Feedback',
      description: 'Share private notes about your recent cup, meal, or café experience.',
      action: (
        <Button variant="outline" size="sm" onClick={() => onSelectMode('feedback')}>
          Share feedback
        </Button>
      ),
    },
    ...(instagram
      ? [
          {
            index: '03',
            title: 'Instagram',
            description: 'Connect with @sukoonthecafeindia for café updates and direct messages.',
            action: (
              <ExternalButtonLink href={instagram} variant="outline" size="sm">
                Message on Instagram
              </ExternalButtonLink>
            ),
          },
        ]
      : []),
    {
      index: instagram ? '04' : '03',
      title: 'Visit a Café',
      description: 'Find Kanker, Raipur, Bhilai, and Jagdalpur locations with Google Maps pins.',
      action: (
        <ButtonLink to={routes.outlets} variant="outline" size="sm">
          Find a Café
        </ButtonLink>
      ),
    },
  ]

  return (
    <section
      ref={ref}
      className={`ct-quick motion-fade ${visible ? 'is-visible' : ''}`}
      aria-labelledby="quick-contact-heading"
    >
      <div className="wrap">
        <div className="ct-quick__head">
          <div>
            <p className="t-label ct-eyebrow">Verified Channels</p>
            <h2 id="quick-contact-heading">Ways to reach Sukoon</h2>
          </div>
        </div>

        <div className="ct-quick__grid">
          {cards.map(card => (
            <article key={card.index} className="ct-quick__card">
              <div>
                <span className="t-label ct-quick__index">{card.index}</span>
                <h3 className="ct-quick__title">{card.title}</h3>
                <p className="t-body-sm ct-quick__desc">{card.description}</p>
              </div>
              <div className="ct-quick__action">{card.action}</div>
            </article>
          ))}
        </div>

        <p className="t-caption ct-quick__note">
          Only verified communication channels are shown here. Direct branch telephone numbers, WhatsApp, and official email addresses will be listed once confirmed by the business.
        </p>
      </div>
    </section>
  )
}

type SubmitBanner =
  | { kind: 'success'; referenceId: string; receivedAt: string; submissionType: ClientSubmissionType }
  | { kind: 'unconfigured'; message: string }
  | { kind: 'rate-limited'; message: string }
  | { kind: 'error'; message: string }

interface ContactFormSectionProps {
  mode: ClientSubmissionType
  onModeChange: (mode: ClientSubmissionType) => void
  selectedOutlet: ClientOutletSlug
  onOutletChange: (slug: ClientOutletSlug) => void
  instagram?: string
}

export function ContactFormSection({
  mode,
  onModeChange,
  selectedOutlet,
  onOutletChange,
  instagram,
}: ContactFormSectionProps) {
  const formSectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const isSubmittingRef = useRef(false)
  const tabIdPrefix = useId()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [category, setCategory] = useState<ClientEnquiryCategory>('general')
  const [rating, setRating] = useState<number | null>(null)
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<ContactFieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [banner, setBanner] = useState<SubmitBanner | null>(null)
  const [copyNote, setCopyNote] = useState<string | null>(null)
  const [apiStatus, setApiStatus] = useState<'unknown' | 'configured' | 'unconfigured'>('unknown')

  useEffect(() => {
    if (!isEnquiryStatusCheckEnabled()) return
    const controller = new AbortController()
    fetch('/api/enquiry', { signal: controller.signal })
      .then(res => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean } | null) => {
        if (!data || typeof data.configured !== 'boolean') return
        setApiStatus(data.configured ? 'configured' : 'unconfigured')
      })
      .catch(() => {
        // Keep neutral state silently if status endpoint is unreachable
      })
    return () => controller.abort()
  }, [])

  const currentValues: ContactFormValues = {
    submissionType: mode,
    name,
    email,
    phone,
    outletSlug: selectedOutlet,
    category: mode === 'feedback' ? 'feedback' : category,
    rating: mode === 'feedback' ? rating : null,
    message,
    website,
  }

  const clearFieldError = (field: keyof ContactFormValues) => {
    setErrors(prev => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleModeSwitch = (nextMode: ClientSubmissionType) => {
    onModeChange(nextMode)
    setErrors({})
    setBanner(null)
    setCopyNote(null)
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      handleModeSwitch(mode === 'enquiry' ? 'feedback' : 'enquiry')
    }
  }

  const handleRatingKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: number) => {
    let next: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = current >= 5 ? 1 : current + 1
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = current <= 1 ? 5 : current - 1
    if (next === null) return
    event.preventDefault()
    setRating(next)
    clearFieldError('rating')
    const target = formRef.current?.querySelector<HTMLButtonElement>(`[data-rating-score="${next}"]`)
    target?.focus()
  }

  const focusFirstError = (fieldErrors: ContactFieldErrors) => {
    const order: (keyof ContactFormValues)[] = ['name', 'email', 'phone', 'rating', 'message']
    const first = order.find(key => Boolean(fieldErrors[key]))
    if (!first || !formRef.current) return
    const selector =
      first === 'rating'
        ? '[data-field="rating"] button'
        : `[name="${first}"]`
    const target = formRef.current.querySelector<HTMLElement>(selector)
    target?.focus()
  }

  const handleCopyDraft = async () => {
    const lines = [
      mode === 'feedback' ? 'Sukoon The Cafe — Feedback' : 'Sukoon The Cafe — Enquiry',
      `Outlet: ${selectedOutlet === 'general' ? 'General' : selectedOutlet}`,
      mode === 'feedback' && rating ? `Rating: ${rating}/5` : `Category: ${category}`,
      name.trim() ? `Name: ${name.trim()}` : '',
      email.trim() ? `Email: ${email.trim()}` : '',
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      '',
      message.trim(),
    ].filter(Boolean)
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopyNote('Draft copied to clipboard.')
    } catch {
      setCopyNote('Could not access clipboard. You can select and copy your message directly.')
    }
  }

  const handleResetAfterSuccess = () => {
    setName('')
    setEmail('')
    setPhone('')
    setCategory('general')
    setRating(null)
    setMessage('')
    setWebsite('')
    setErrors({})
    setBanner(null)
    setCopyNote(null)
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmittingRef.current) return

    setCopyNote(null)
    const clientErrors = validateContactForm(currentValues)
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors)
      setBanner(null)
      focusFirstError(clientErrors)
      return
    }

    isSubmittingRef.current = true
    setSubmitting(true)
    setErrors({})
    setBanner(null)

    const endpoint = mode === 'feedback' ? '/api/feedback' : '/api/enquiry'
    const payload = {
      submissionType: mode,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      outletSlug: selectedOutlet,
      category: mode === 'feedback' ? 'feedback' : category,
      ...(mode === 'feedback' && rating !== null ? { rating } : {}),
      message: message.trim(),
      website,
    }

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      let data: {
        ok?: boolean
        code?: string
        message?: string
        referenceId?: string
        receivedAt?: string
        submissionType?: ClientSubmissionType
        fieldErrors?: ContactFieldErrors
      } | null = null
      try {
        data = await response.json()
      } catch {
        data = null
      }

      if ((response.status === 200 || response.status === 201) && data?.ok && data.referenceId) {
        setBanner({
          kind: 'success',
          referenceId: data.referenceId,
          receivedAt: data.receivedAt ?? new Date().toISOString(),
          submissionType: data.submissionType ?? mode,
        })
        return
      }

      if (response.status === 400 && data?.fieldErrors) {
        setErrors(data.fieldErrors)
        setBanner({
          kind: 'error',
          message: data.message ?? 'Please check the highlighted fields and try again.',
        })
        focusFirstError(data.fieldErrors)
        return
      }

      if (response.status === 429) {
        setBanner({
          kind: 'rate-limited',
          message:
            data?.message ??
            'Too many submissions received. Please wait a few minutes before trying again.',
        })
        return
      }

      if (response.status === 503 || response.status === 404 || response.status === 405) {
        setApiStatus('unconfigured')
        setBanner({
          kind: 'unconfigured',
          message:
            data?.message ??
            'Online message delivery is not yet connected to a live inbox. Your message was not sent — please reach us on Instagram or visit a Sukoon café directly.',
        })
        return
      }

      setBanner({
        kind: 'error',
        message:
          data?.message ??
          'We could not deliver your message right now. Your draft is still saved below — please try again shortly or reach us on Instagram.',
      })
    } catch {
      setBanner({
        kind: 'error',
        message:
          'Unable to reach the server right now. Check your connection and try again, or copy your draft to send via Instagram.',
      })
    } finally {
      isSubmittingRef.current = false
      setSubmitting(false)
    }
  }

  const msgMin = mode === 'feedback' ? CLIENT_LIMITS.feedbackMessageMin : CLIENT_LIMITS.enquiryMessageMin

  return (
    <section
      ref={formSectionRef}
      id="enquiry-form"
      className="ct-form-section paper"
      aria-labelledby="enquiry-heading"
    >
      <div className="wrap ct-form-layout">
        <aside className="ct-form-aside">
          <p className="t-label ct-eyebrow">Direct Message</p>
          <h2 id="enquiry-heading" className="ct-form-aside__title">
            {mode === 'feedback' ? 'Share your experience' : 'Write to us'}
          </h2>
          <p className="ct-form-aside__lead">
            {mode === 'feedback'
              ? 'Honest notes help every table feel calmer. Customer feedback is reviewed privately and never published publicly without your consent.'
              : 'Send a menu question, outlet query, or general note. Select a specific café if your message relates to one city.'}
          </p>

          <div className="ct-status-row">
            {apiStatus === 'configured' && <StatusBadge tone="success">Online inbox active</StatusBadge>}
            {apiStatus === 'unconfigured' && (
              <StatusBadge tone="warning">Email delivery pending setup</StatusBadge>
            )}
            {apiStatus === 'unknown' && (
              <StatusBadge tone="neutral">Enquiry &amp; private feedback</StatusBadge>
            )}
          </div>

          <div className="ct-aside-rule">
            <p className="t-label">Good to know</p>
            <ul className="ct-aside-list">
              <li>Messages are sent only after live server confirmation — never simulated.</li>
              <li>Phone number is always optional.</li>
              <li>Please do not include payment details or sensitive personal documents.</li>
              {instagram && (
                <li>
                  Prefer social chat? <ExternalLink href={instagram}>Instagram @sukoonthecafeindia</ExternalLink>
                </li>
              )}
            </ul>
          </div>
        </aside>

        <div className="ct-form-card">
          <div className="ct-mode-tabs" role="tablist" aria-label="Message type">
            <button
              id={`${tabIdPrefix}-tab-enquiry`}
              type="button"
              role="tab"
              className="ct-mode-tab"
              aria-selected={mode === 'enquiry'}
              aria-controls={`${tabIdPrefix}-panel`}
              tabIndex={mode === 'enquiry' ? 0 : -1}
              onClick={() => handleModeSwitch('enquiry')}
              onKeyDown={handleTabKeyDown}
            >
              General Enquiry
            </button>
            <button
              id={`${tabIdPrefix}-tab-feedback`}
              type="button"
              role="tab"
              className="ct-mode-tab"
              aria-selected={mode === 'feedback'}
              aria-controls={`${tabIdPrefix}-panel`}
              tabIndex={mode === 'feedback' ? 0 : -1}
              onClick={() => handleModeSwitch('feedback')}
              onKeyDown={handleTabKeyDown}
            >
              Customer Feedback
            </button>
          </div>

          {apiStatus === 'unconfigured' && banner?.kind !== 'unconfigured' && (
            <div className="ct-notice ct-notice--warning" role="status">
              <h3>Online delivery is being finalized</h3>
              <p className="t-body-sm">
                This environment does not yet have an active email inbox or storage destination configured. You can test validation below, or message us directly on Instagram.
              </p>
            </div>
          )}

          {banner?.kind === 'success' ? (
            <div
              id={`${tabIdPrefix}-panel`}
              role="status"
              className="ct-notice ct-notice--success"
            >
              <h3>
                {banner.submissionType === 'feedback'
                  ? 'Thank you — feedback received'
                  : 'Message received'}
              </h3>
              <p className="t-body-sm">
                Your {banner.submissionType === 'feedback' ? 'private feedback' : 'enquiry'} was accepted by the server. Keep your reference number below for follow-up.
              </p>
              <p className="ct-notice__meta">
                Reference: <strong>{banner.referenceId}</strong> ·{' '}
                {new Intl.DateTimeFormat('en-IN', {
                  timeZone: 'Asia/Kolkata',
                  dateStyle: 'medium',
                  timeStyle: 'short',
                }).format(new Date(banner.receivedAt))}{' '}
                IST
              </p>
              <div className="ct-notice__actions">
                <Button variant="primary" size="sm" onClick={handleResetAfterSuccess}>
                  Send another message
                </Button>
                <ButtonLink to={routes.menu} variant="outline" size="sm">
                  Explore Menu
                </ButtonLink>
              </div>
            </div>
          ) : (
            <form
              ref={formRef}
              id={`${tabIdPrefix}-panel`}
              role="tabpanel"
              aria-labelledby={`${tabIdPrefix}-tab-${mode}`}
              className="ct-form"
              noValidate
              onSubmit={handleSubmit}
            >
              {banner && (
                <div
                  className={`ct-notice ${
                    banner.kind === 'unconfigured' || banner.kind === 'rate-limited'
                      ? 'ct-notice--warning'
                      : 'ct-notice--error'
                  }`}
                  role={banner.kind === 'error' ? 'alert' : 'status'}
                >
                  <h3>
                    {banner.kind === 'unconfigured'
                      ? 'Your message was not sent'
                      : banner.kind === 'rate-limited'
                        ? 'Please pause before retrying'
                        : 'Could not send message'}
                  </h3>
                  <p className="t-body-sm">{banner.message}</p>
                  <div className="ct-notice__actions">
                    {message.trim().length > 0 && (
                      <Button variant="outline" size="sm" onClick={handleCopyDraft}>
                        Copy message draft
                      </Button>
                    )}
                    {instagram && (
                      <ExternalButtonLink href={instagram} variant="primary" size="sm">
                        Message on Instagram
                      </ExternalButtonLink>
                    )}
                    <ButtonLink to={routes.outlets} variant="outline" size="sm">
                      Find a Café
                    </ButtonLink>
                  </div>
                  {copyNote && <p className="t-caption">{copyNote}</p>}
                </div>
              )}

              <p className="t-caption ct-form__required-note">
                {mode === 'enquiry'
                  ? 'Fields marked * are required.'
                  : 'Rating and feedback message are required. Contact details are optional.'}
              </p>

              <div className="ct-form__row">
                <TextField
                  name="name"
                  label={mode === 'enquiry' ? 'Full name *' : 'Full name (optional)'}
                  autoComplete="name"
                  maxLength={CLIENT_LIMITS.nameMax}
                  required={mode === 'enquiry'}
                  value={name}
                  error={errors.name}
                  onChange={e => {
                    setName(e.target.value)
                    clearFieldError('name')
                  }}
                />
                <TextField
                  name="email"
                  type="email"
                  label={mode === 'enquiry' ? 'Email address *' : 'Email address (optional)'}
                  autoComplete="email"
                  inputMode="email"
                  maxLength={CLIENT_LIMITS.emailMax}
                  required={mode === 'enquiry'}
                  value={email}
                  error={errors.email}
                  onChange={e => {
                    setEmail(e.target.value)
                    clearFieldError('email')
                  }}
                />
              </div>

              <div className="ct-form__row">
                <TextField
                  name="phone"
                  type="tel"
                  label="Phone number (optional)"
                  autoComplete="tel"
                  inputMode="tel"
                  maxLength={CLIENT_LIMITS.phoneMax}
                  hint="Include country code if outside India"
                  value={phone}
                  error={errors.phone}
                  onChange={e => {
                    setPhone(e.target.value)
                    clearFieldError('phone')
                  }}
                />
                <SelectField
                  name="outletSlug"
                  label={mode === 'feedback' ? 'Which café did you visit?' : 'Select outlet'}
                  value={selectedOutlet}
                  onChange={e => onOutletChange(e.target.value as ClientOutletSlug)}
                >
                  <option value="general">General (Not outlet-specific)</option>
                  {OUTLETS.map(outlet => (
                    <option key={outlet.slug} value={outlet.slug}>
                      {outlet.city}, {outlet.state}
                    </option>
                  ))}
                </SelectField>
              </div>

              {mode === 'enquiry' ? (
                <SelectField
                  name="category"
                  label="Enquiry category"
                  value={category}
                  onChange={e => setCategory(e.target.value as ClientEnquiryCategory)}
                >
                  {CLIENT_CATEGORY_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </SelectField>
              ) : (
                <fieldset
                  className="ct-rating-group"
                  data-field="rating"
                  aria-describedby={errors.rating ? `${tabIdPrefix}-rating-error` : undefined}
                >
                  <legend>Overall café experience *</legend>
                  <div className="ct-rating-scale" role="radiogroup" aria-label="Experience rating from 1 to 5">
                    {[1, 2, 3, 4, 5].map(score => {
                      const isSelected = rating === score
                      const isTabStop = isSelected || (rating === null && score === 1)
                      return (
                        <button
                          key={score}
                          type="button"
                          role="radio"
                          data-rating-score={score}
                          aria-checked={isSelected}
                          aria-label={`${score} out of 5 — ${RATING_LABELS[score]}`}
                          tabIndex={isTabStop ? 0 : -1}
                          className="ct-rating-btn"
                          onKeyDown={e => handleRatingKeyDown(e, score)}
                          onClick={() => {
                            setRating(score)
                            clearFieldError('rating')
                          }}
                        >
                          <span className="ct-rating-num">{score}</span>
                        </button>
                      )
                    })}
                  </div>
                  {rating !== null && (
                    <span className="t-caption ct-rating-caption">
                      Selected: {rating} / 5 — {RATING_LABELS[rating]}
                    </span>
                  )}
                  {errors.rating && (
                    <span
                      id={`${tabIdPrefix}-rating-error`}
                      className="sk-field__error"
                      role="alert"
                    >
                      {errors.rating}
                    </span>
                  )}
                </fieldset>
              )}

              <div>
                <TextAreaField
                  name="message"
                  className="ct-textarea"
                  label={mode === 'feedback' ? 'Your feedback *' : 'Message *'}
                  placeholder={
                    mode === 'feedback'
                      ? 'Tell us what felt warm or what we could improve.'
                      : 'How can we help?'
                  }
                  maxLength={CLIENT_LIMITS.messageMax}
                  required
                  value={message}
                  error={errors.message}
                  onChange={e => {
                    setMessage(e.target.value)
                    clearFieldError('message')
                  }}
                />
                <div className="ct-label-meta" style={{ marginTop: '0.35rem' }}>
                  <span className="t-caption">
                    Minimum {msgMin} characters
                  </span>
                  <span className="t-caption ct-char-count" aria-live="polite">
                    {message.length} / {CLIENT_LIMITS.messageMax}
                  </span>
                </div>
              </div>

              {/* Anti-spam honeypot field — intentionally hidden from people and assistive tools */}
              <div className="ct-honeypot" aria-hidden="true">
                <label htmlFor={`${tabIdPrefix}-website`}>Leave this field empty</label>
                <input
                  id={`${tabIdPrefix}-website`}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={e => setWebsite(e.target.value)}
                />
              </div>

              <div className="ct-privacy-box">
                <p>
                  <strong>Privacy notice:</strong> Information submitted here is used only to review and respond to your enquiry or private feedback. Do not include payment card or sensitive personal information. Final legal privacy policy text is pending owner approval.
                </p>
              </div>

              <div className="ct-form__submit-row">
                <Button type="submit" variant="primary" loading={submitting}>
                  {submitting
                    ? 'Sending…'
                    : mode === 'feedback'
                      ? 'Submit Feedback'
                      : 'Submit Enquiry'}
                </Button>
                <span className="t-caption ct-rating-caption">
                  {mode === 'feedback'
                    ? 'Reviewed privately · never auto-published'
                    : 'Only confirmed after server acceptance'}
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function OutletContactsSection({
  cmsOutlets,
  onEnquireOutlet,
}: {
  cmsOutlets: Outlet[]
  onEnquireOutlet: (slug: ClientOutletSlug) => void
}) {
  const cmsByCity = new Map(cmsOutlets.map(item => [item.city.toLowerCase(), item]))
  const merged: EnrichedOutlet[] = OUTLETS.map(base =>
    mergeCmsOutlet(base, cmsByCity.get(base.city.toLowerCase())),
  )

  return (
    <section className="ct-outlets surface-espresso" aria-labelledby="outlet-contacts-heading">
      <div className="wrap">
        <div className="ct-outlets__head">
          <div>
            <p className="t-label ct-eyebrow">Four Locations</p>
            <h2 id="outlet-contacts-heading" className="ct-outlets__title">
              Contact by outlet
            </h2>
          </div>
          <ButtonLink to={routes.outlets} variant="outline">
            Open Interactive Locator
          </ButtonLink>
        </div>

        <div className="ct-outlets__grid">
          {merged.map(outlet => {
            const openStatus = getOutletOpenStatus(outlet.schedule)
            return (
              <article key={outlet.slug} className="ct-outlet-card">
                <div className="ct-outlet-card__top">
                  <span className="t-label ct-outlet-card__state">{outlet.state}</span>
                  <span className="t-caption ct-outlet-card__coords">
                    {formatCoords(outlet.lat, outlet.lng)}
                  </span>
                </div>

                <h3 className="ct-outlet-card__city">
                  <Link to={`/locate-us/${outlet.slug}/`}>{outlet.city}</Link>
                </h3>

                {outlet.address && <p className="t-body-sm ct-outlet-card__detail">{outlet.address}</p>}
                {outlet.hoursText && (
                  <p className="t-body-sm ct-outlet-card__detail">
                    Hours: {outlet.hoursText}
                    {openStatus ? ` · ${openStatus.label}` : ''}
                  </p>
                )}
                {outlet.phone && (
                  <p className="t-body-sm ct-outlet-card__detail">
                    Phone: <a href={`tel:${outlet.phone}`}>{outlet.phone}</a>
                  </p>
                )}
                {!outlet.address && !outlet.hoursText && !outlet.phone && (
                  <p className="ct-outlet-card__pending">
                    Street address, verified hours, and direct branch phone are pending owner confirmation. Google Maps pin and directions are active.
                  </p>
                )}

                <div className="ct-outlet-card__actions">
                  <button
                    type="button"
                    className="ct-outlet-card__enquire"
                    onClick={() => onEnquireOutlet(outlet.slug)}
                  >
                    Enquire about {outlet.city}
                  </button>
                  <ExternalLink href={outlet.directionsUrl}>Get Directions</ExternalLink>
                  <TextLink to={`/locate-us/${outlet.slug}/`}>View Outlet</TextLink>
                  {outlet.phone && (
                    <a className="text-link" href={`tel:${outlet.phone}`}>
                      Call
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ContactFaqSection({ instagram }: { instagram?: string }) {
  const items: AccordionItem[] = [
    {
      id: 'locations',
      heading: 'Where are Sukoon cafés located?',
      content: (
        <p className="t-body-sm ct-faq__answer">
          Sukoon The Cafe has four verified locations in Chhattisgarh: Kanker, Raipur, Bhilai, and Jagdalpur. Visit <Link to={routes.outlets}>Find a Café</Link> to view Google Maps pins, directions, and individual branch pages.
        </p>
      ),
    },
    {
      id: 'menu',
      heading: 'Where can I view the menu and prices?',
      content: (
        <p className="t-body-sm ct-faq__answer">
          Explore the complete interactive <Link to={routes.menu}>digital menu</Link> with search, filters, categories, and verified prices extracted from the current menu PDF. A copy of the full PDF remains available on the same page.
        </p>
      ),
    },
    {
      id: 'contact-outlet',
      heading: 'How can I contact a specific outlet?',
      content: (
        <p className="t-body-sm ct-faq__answer">
          Choose your preferred city in the <a href="#enquiry-form">enquiry form above</a> or reach out via{' '}
          {instagram ? (
            <ExternalLink href={instagram}>Instagram</ExternalLink>
          ) : (
            'our café locator'
          )}
          . Verified direct telephone numbers will be displayed on each branch card once confirmed by the business owner.
        </p>
      ),
    },
    {
      id: 'directions',
      heading: 'How do I get directions to a café?',
      content: (
        <p className="t-body-sm ct-faq__answer">
          Every branch card above and on the <Link to={routes.outlets}>Find a Café</Link> page links straight to verified Google Maps directions. The locator also includes an optional, user-triggered nearest-café helper.
        </p>
      ),
    },
    {
      id: 'feedback',
      heading: 'How can I share feedback about my visit?',
      content: (
        <p className="t-body-sm ct-faq__answer">
          Switch the form above to the <strong>Customer Feedback</strong> tab, pick the outlet you visited, rate your experience, and leave a note. Feedback is kept private and is never posted publicly without your permission.
        </p>
      ),
    },
    {
      id: 'amenities',
      heading: 'Are reservations, delivery, Wi-Fi, or parking available?',
      content: (
        <p className="t-body-sm ct-faq__answer">
          We only publish branch amenities and services that have been confirmed for each outlet. Please check with the café directly before visiting for specific seating, parking, or ordering arrangements.
        </p>
      ),
    },
  ]

  return (
    <section className="ct-faq paper" aria-labelledby="contact-faq-heading">
      <div className="wrap ct-faq__grid">
        <div>
          <p className="t-label ct-eyebrow">Quick Answers</p>
          <h2 id="contact-faq-heading" className="ct-faq__title">
            Frequently asked
          </h2>
          <p className="t-body-sm ct-faq__lead">
            Verified answers only — details pending owner confirmation are never guessed here.
          </p>
        </div>

        <Accordion items={items} defaultOpenId="locations" />
      </div>
    </section>
  )
}

export function ContactSocialAndClosing({ instagram }: { instagram?: string }) {
  return (
    <>
      {instagram && (
        <section className="ct-social" aria-labelledby="contact-social-heading">
          <div className="wrap ct-social__inner">
            <div>
              <p className="t-label ct-eyebrow">Community</p>
              <h2 id="contact-social-heading" className="ct-social__handle">
                @sukoonthecafeindia
              </h2>
              <p className="t-body-sm ct-social__desc">
                Daily pours, warm corners, and café moments from across Chhattisgarh. Follow along or send a direct message anytime.
              </p>
            </div>
            <ExternalButtonLink href={instagram} variant="primary">
              Follow on Instagram
            </ExternalButtonLink>
          </div>
        </section>
      )}

      <section className="ct-closing paper" aria-labelledby="contact-closing-heading">
        <div className="wrap">
          <div className="ct-closing__cup">
            <Cup />
          </div>
          <h2 id="contact-closing-heading" className="ct-closing__title">
            A little pause is always waiting.
          </h2>
          <div className="ct-closing__actions">
            <ButtonLink to={routes.menu} variant="primary">
              Explore Menu
            </ButtonLink>
            <ButtonLink to={routes.outlets} variant="outline">
              Find a Café
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
