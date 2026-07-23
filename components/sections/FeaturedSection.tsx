'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'
import ProductCard from '@/components/ui/ProductCard'
import ProductModal from '@/components/ui/ProductModal'
import GhostButton from '@/components/ui/GhostButton'
import { useProductModal } from '@/hooks/useProductModal'
import { cn } from '@/lib/utils/cn'
import type { Product, CollectionType } from '@/types'

interface FeaturedSectionProps {
  bestSellers: Product[]
  trending: Product[]
  newArrivals: Product[]
  staffPicks: Product[]
}

const tabs: { label: string; key: CollectionType }[] = [
  { label: 'Best Sellers', key: 'featured' },
  { label: 'Trending', key: 'trending' },
  { label: 'New Arrivals', key: 'new-arrival' },
  { label: 'Staff Picks', key: 'staff-pick' },
]

export default function FeaturedSection({
  bestSellers,
  trending,
  newArrivals,
  staffPicks,
}: FeaturedSectionProps) {
  const [activeTab, setActiveTab] = useState<CollectionType>('featured')
  const { isOpen, selectedProduct, openModal, close } = useProductModal()

  const productMap: Record<CollectionType, Product[]> = {
    featured: bestSellers,
    trending: trending,
    'new-arrival': newArrivals,
    'staff-pick': staffPicks,
  }

  const activeProducts = productMap[activeTab] || []

  return (
    <section
      id="collections"
      className={cn('bg-[#E8D5C4]', 'py-20 md:py-32')}
    >
      <div className="container">
        <SectionHeader
          label="Curated For You"
          title="Featured Collections"
          subtitle="Handpicked pieces that define the STANCY aesthetic."
          align="center"
          theme="light"
        />

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'relative px-6 py-2 rounded-full',
                'font-body text-xs tracking-widest uppercase',
                'transition-all duration-300',
                activeTab === tab.key
                  ? 'bg-[#3D1F5E] text-[#FAF6F1] shadow-stancySm'
                  : 'bg-[#FAF6F1]/60 text-[#3D1F5E] hover:bg-[#FAF6F1]'
              )}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.span
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-full bg-[#3D1F5E] -z-10"
                  transition={{ duration: 0.3 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {activeProducts.length > 0 ? (
              <div className={cn(
                'grid gap-6',
                'grid-cols-1 sm:grid-cols-2',
                'md:grid-cols-3 lg:grid-cols-4'
              )}>
                {activeProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <ProductCard
                      product={product}
                      onView={openModal}
                      priority={index < 4}
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className={cn(
                'flex flex-col items-center justify-center',
                'py-20 gap-4'
              )}>
                <span className="editorial-label text-[#9B8EA0]">
                  ✦ Coming Soon ✦
                </span>
                <p className="font-body text-sm text-[#9B8EA0]">
                  New products arriving soon. Stay tuned.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* View All CTA */}
        {activeProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center mt-12"
          >
            <GhostButton
              href="/#fragrance-skin"
              showArrow
              className="text-[#3D1F5E]"
            >
              View All Collections
            </GhostButton>
          </motion.div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        isOpen={isOpen}
        onClose={close}
      />
    </section>
  )
}