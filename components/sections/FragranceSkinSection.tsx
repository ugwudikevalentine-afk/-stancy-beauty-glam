'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import ProductCard from '@/components/ui/ProductCard'
import ProductModal from '@/components/ui/ProductModal'
import GhostButton from '@/components/ui/GhostButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { useProductModal } from '@/hooks/useProductModal'
import { cn } from '@/lib/utils/cn'
import type { Product, ProductCategory } from '@/types'

interface FragranceSkinSectionProps {
  products: Product[]
}

const subCategories: { label: string; key: ProductCategory | 'all' }[] = [
  { label: 'All', key: 'all' },
  { label: 'Perfumes', key: 'fragrance' },
  { label: 'Diffusers', key: 'diffuser' },
  { label: 'Gift Sets', key: 'gift-set' },
  { label: 'Skincare', key: 'skincare' },
  { label: 'Beauty', key: 'beauty' },
]

const fragranceHighlights = [
  {
    icon: '🕌',
    title: 'Arabian Perfumes',
    desc: 'Rich, warm, and deeply captivating scents from the heart of Arabia.',
  },
  {
    icon: '🌿',
    title: 'Diffusers',
    desc: 'Fill your space with luxury aromas that linger beautifully.',
  },
  {
    icon: '🎁',
    title: 'Gift Sets',
    desc: 'Curated gift collections perfect for every occasion.',
  },
  {
    icon: '✨',
    title: 'Sadoer Masks',
    desc: 'Premium skincare for glowing, radiant skin.',
  },
]

export default function FragranceSkinSection({
  products,
}: FragranceSkinSectionProps) {
  const { isOpen, selectedProduct, openModal, close } = useProductModal()
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory | 'all'>('all')

  // UPDATED — filter by category OR tag
  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter(
          (p) =>
            p.category === activeCategory ||
            p.tags?.includes(activeCategory)
        )

  const isEmpty = products.length === 0

  return (
    <section
      id="fragrance-skin"
      className={cn('bg-[#3D1F5E]', 'py-20 md:py-32')}
    >
      {/* Editorial Banner */}
      <AnimatedSection direction="none" delay={0}>
        <div className={cn(
          'relative w-full h-[350px] md:h-[450px]',
          'overflow-hidden mb-16 md:mb-24'
        )}>
          <Image
            src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=2000&auto=format&fit=crop"
            alt="The Fragrance & Skin Bar — STANCY"
            fill
            className="object-cover"
            priority={false}
            sizes="100vw"
          />
          <div className={cn(
            'absolute inset-0',
            'bg-gradient-to-b',
            'from-[#3D1F5E]/60 via-transparent to-[#3D1F5E]'
          )} />
          <div className={cn(
            'absolute inset-0',
            'flex flex-col items-center justify-center',
            'text-center gap-4'
          )}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center gap-4"
            >
              <Sparkles size={32} className="text-[#C9A84C]" />
              <span className="editorial-label text-[#C9A84C]">
                ✦ STANCY Exclusive ✦
              </span>
              <h2 className={cn(
                'font-display font-light',
                'text-4xl md:text-6xl',
                'text-[#FAF6F1] leading-tight'
              )}>
                The Fragrance
                <br />
                & Skin Bar
              </h2>
              <p className={cn(
                'font-body text-sm md:text-base',
                'text-[#FAF6F1]/70',
                'max-w-md'
              )}>
                Scent your world. Glow your skin.
              </p>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      <div className="container">
        <SectionHeader
          label="Scent & Skin"
          title="Crafted for Your Senses"
          subtitle="Arabian perfumes, luxury diffusers, gift sets, and premium skincare — all in one place."
          align="center"
          theme="dark"
        />

        {/* Highlights Grid */}
        <StaggerContainer
          className={cn(
            'grid gap-6 mb-16',
            'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          )}
          staggerDelay={0.1}
        >
          {fragranceHighlights.map((item) => (
            <StaggerItem key={item.title}>
              <div className={cn(
                'flex flex-col gap-3 p-6',
                'bg-[#FAF6F1]/5 rounded-card',
                'border border-[#C9A84C]/20',
                'hover:border-[#C9A84C]/50',
                'transition-all duration-300'
              )}>
                <span className="text-3xl">{item.icon}</span>
                <h3 className={cn(
                  'font-display text-lg font-light',
                  'text-[#FAF6F1]'
                )}>
                  {item.title}
                </h3>
                <p className="font-body text-sm text-[#9B8EA0] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Category Filter Tabs */}
        {!isEmpty && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {subCategories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={cn(
                  'px-5 py-2 rounded-full',
                  'font-body text-xs tracking-widest uppercase',
                  'transition-all duration-300',
                  activeCategory === cat.key
                    ? 'bg-[#C9A84C] text-[#3D1F5E]'
                    : 'bg-[#FAF6F1]/10 text-[#FAF6F1]/70 hover:bg-[#FAF6F1]/20'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {isEmpty ? (
          <div className={cn(
            'flex flex-col items-center justify-center',
            'py-20 gap-4'
          )}>
            <span className="editorial-label text-[#C9A84C]">
              ✦ Coming Soon ✦
            </span>
            <p className="font-body text-sm text-[#9B8EA0]">
              Our fragrance and skin collection is being curated.
            </p>
          </div>
        ) : (
          <StaggerContainer
            className={cn(
              'grid gap-6',
              'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
            )}
            staggerDelay={0.08}
          >
            {filteredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard
                  product={product}
                  onView={openModal}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        {/* CTA */}
        {!isEmpty && (
          <AnimatedSection
            direction="up"
            delay={0.3}
            className="flex justify-center mt-12"
          >
            <GhostButton
              href="/#fragrance-skin"
              showArrow
              theme="dark"
            >
              Explore Full Fragrance Bar
            </GhostButton>
          </AnimatedSection>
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