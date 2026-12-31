import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Outlet } from '../../shared/types'
import {
  ContactFormSection,
  ContactFaqSection,
  ContactHero,
  ContactSocialAndClosing,
  OutletContactsSection,
  QuickContactCards,
} from '../components/contact/ContactSections'
import { getScrollBehavior } from '../lib/motion'
import {
  isValidOutletSlug,
  type ClientOutletSlug,
  type ClientSubmissionType,
} from '../lib/enquiryValidation'

function scrollToEnquiryForm() {
  const target = document.getElementById('enquiry-form')
  if (!target) return
  target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' })
}

export default function ContactPage({
  outlets = [],
  instagram,
}: {
  outlets?: Outlet[]
  instagram?: string
}) {
  const [searchParams, setSearchParams] = useSearchParams()

  const [mode, setMode] = useState<ClientSubmissionType>(() =>
    searchParams.get('mode') === 'feedback' ? 'feedback' : 'enquiry',
  )
  const [selectedOutlet, setSelectedOutlet] = useState<ClientOutletSlug>(() => {
    const param = searchParams.get('outlet')
    return isValidOutletSlug(param) ? param : 'general'
  })

  useEffect(() => {
    const paramOutlet = searchParams.get('outlet')
    if (isValidOutletSlug(paramOutlet) && paramOutlet !== selectedOutlet) {
      setSelectedOutlet(paramOutlet)
    }
    const paramMode = searchParams.get('mode')
    if (paramMode === 'feedback' || paramMode === 'enquiry') {
      if (paramMode !== mode) setMode(paramMode)
    }
    // Sync only when URL query parameters change externally
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const updateParams = (nextMode: ClientSubmissionType, nextOutlet: ClientOutletSlug) => {
    const params = new URLSearchParams(searchParams)
    if (nextMode === 'feedback') params.set('mode', 'feedback')
    else params.delete('mode')
    if (nextOutlet !== 'general') params.set('outlet', nextOutlet)
    else params.delete('outlet')
    setSearchParams(params, { replace: true })
  }

  const handleModeChange = (nextMode: ClientSubmissionType) => {
    setMode(nextMode)
    updateParams(nextMode, selectedOutlet)
  }

  const handleOutletChange = (nextOutlet: ClientOutletSlug) => {
    setSelectedOutlet(nextOutlet)
    updateParams(mode, nextOutlet)
  }

  const handleJumpToMode = (nextMode: ClientSubmissionType) => {
    handleModeChange(nextMode)
    requestAnimationFrame(scrollToEnquiryForm)
  }

  const handleEnquireOutlet = (slug: ClientOutletSlug) => {
    setMode('enquiry')
    setSelectedOutlet(slug)
    updateParams('enquiry', slug)
    requestAnimationFrame(scrollToEnquiryForm)
  }

  return (
    <div className="ct-page motion-page">
      <ContactHero onJumpToForm={handleJumpToMode} />
      <QuickContactCards instagram={instagram} onSelectMode={handleJumpToMode} />
      <ContactFormSection
        mode={mode}
        onModeChange={handleModeChange}
        selectedOutlet={selectedOutlet}
        onOutletChange={handleOutletChange}
        instagram={instagram}
      />
      <OutletContactsSection cmsOutlets={outlets} onEnquireOutlet={handleEnquireOutlet} />
      <ContactFaqSection instagram={instagram} />
      <ContactSocialAndClosing instagram={instagram} />
    </div>
  )
}
