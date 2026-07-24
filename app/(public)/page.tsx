import HeroSection from '@/components/sections/HeroSection'
import BrandStorySection from '@/components/sections/BrandStorySection'
import FeaturedSection from '@/components/sections/FeaturedSection'
import AuraJournalSection from '@/components/sections/AuraJournalSection'
import MensCollectionSection from '@/components/sections/MensCollectionSection'
import WomensCollectionSection from '@/components/sections/WomensCollectionSection'
import FragranceSkinSection from '@/components/sections/FragranceSkinSection'
import WhyStancySection from '@/components/sections/WhyStancySection'
import SpecialRequestSection from '@/components/sections/SpecialRequestSection'
import StancyStoriesSection from '@/components/sections/StancyStoriesSection'
import StancyEditSection from '@/components/sections/StancyEditSection'
import GiftConciergSection from '@/components/sections/GiftConciergSection'
import StancyRecommendsSection from '@/components/sections/StancyRecommendsSection'
import FindUsSection from '@/components/sections/FindUsSection'
import ContactSection from '@/components/sections/ContactSection'

import {
  getFeaturedProducts,
  getFragranceSkinProducts,
  getMensProducts,
  getWomensProducts,
  getProductsByTag,
} from '@/lib/actions/products'
import { getJournalPosts } from '@/lib/actions/journal'
import { getStories } from '@/lib/actions/stories'
import { getStancyEdit } from '@/lib/actions/edit'
import { getRecommends } from '@/lib/actions/recommends'
import { getBanners } from '@/lib/actions/banners'

export const revalidate = 0
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [
    banners,
    bestSellers,
    trending,
    newArrivals,
    staffPicks,
    mensProducts,
    womensProducts,
    fragranceSkinProducts,
    recommendedProducts,
    journalPosts,
    stories,
    edits,
    recommends,
  ] = await Promise.all([
    getBanners(),
    getFeaturedProducts('featured', 8),
    getFeaturedProducts('trending', 8),
    getFeaturedProducts('new-arrival', 8),
    getFeaturedProducts('staff-pick', 8),
    getMensProducts(5),
    getWomensProducts(5),
    getFragranceSkinProducts(12),
    getProductsByTag('recommends', 8),
    getJournalPosts({ limit: 6 }),
    getStories(),
    getStancyEdit(),
    getRecommends(),
  ])

  return (
    <>
      <HeroSection banners={banners} />
      <BrandStorySection />

      <FeaturedSection
        bestSellers={bestSellers}
        trending={trending}
        newArrivals={newArrivals}
        staffPicks={staffPicks}
      />

      <AuraJournalSection posts={journalPosts} />
      <MensCollectionSection products={mensProducts} />
      <WomensCollectionSection products={womensProducts} />
      <FragranceSkinSection products={fragranceSkinProducts} />
      <WhyStancySection />
      <SpecialRequestSection />
      <StancyStoriesSection stories={stories} />
      <StancyEditSection edits={edits} />
      <GiftConciergSection />
      <StancyRecommendsSection
        recommends={recommends}
        recommendedProducts={recommendedProducts}
      />
      <FindUsSection />
      <ContactSection />
    </>
  )
}