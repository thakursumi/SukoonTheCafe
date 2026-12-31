import type { PageContent } from '../../shared/types'
import { Hero } from '../components/hero/Hero'
import { BrandIntro } from '../components/home/BrandIntro'
import { SignatureShowcase } from '../components/home/SignatureShowcase'
import { FindYourSukoon } from '../components/home/FindYourSukoon'
import { CraftStory } from '../components/home/CraftStory'
import { MenuDiscovery } from '../components/home/MenuDiscovery'
import { GalleryPreviewSection } from '../components/home/GalleryPreviewSection'
import { StoryPreview } from '../components/home/StoryPreview'
import { OutletDiscovery } from '../components/home/OutletDiscovery'
import { TestimonialSection } from '../components/trust/TestimonialSection'
import { CommunitySection } from '../components/home/CommunitySection'
import { ClosingCta } from '../components/home/ClosingCta'

export function HomePage({ content }: { content: PageContent }) {
  return (
    <>
      <Hero />
      <BrandIntro settings={content.settings} fallbackPhoto={content.gallery[1]} />
      <SignatureShowcase items={content.menu} />
      <FindYourSukoon />
      <CraftStory />
      <MenuDiscovery />
      <GalleryPreviewSection photos={content.gallery} instagram={content.settings?.instagram} />
      <StoryPreview />
      <OutletDiscovery outlets={content.outlets} />
      <TestimonialSection />
      <CommunitySection instagram={content.settings?.instagram} photos={content.gallery} />
      <ClosingCta />
    </>
  )
}
