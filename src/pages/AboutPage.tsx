import type { Outlet } from '../../shared/types'
import {
  AtmosphereCollage,
  BrandPhilosophy,
  ClosingStatement,
  CoffeeCraftBand,
  FoodComfortSpread,
  GrowingPresence,
  MomentsBand,
  StoryHero,
  SukoonMeaning,
} from '../components/story/StorySections'

export default function AboutPage({ outlets = [] }: { outlets?: Outlet[] }) {
  return (
    <div className="st-page">
      <StoryHero />
      <SukoonMeaning />
      <BrandPhilosophy />
      <CoffeeCraftBand />
      <FoodComfortSpread />
      <MomentsBand />
      <AtmosphereCollage />
      <GrowingPresence outlets={outlets} />
      <ClosingStatement />
    </div>
  )
}
