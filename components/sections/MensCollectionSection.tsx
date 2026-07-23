'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'
import ProductCard from '@/components/ui/ProductCard'
import ProductModal from '@/components/ui/ProductModal'
import GhostButton from '@/components/ui/GhostButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { useProductModal } from '@/hooks/useProductModal'
import { cn } from '@/lib/utils/cn'
import type { Product } from '@/types'

interface MensCollectionSectionProps {
  products: Product[]
}

export default function MensCollectionSection({
  products,
}: MensCollectionSectionProps) {
  const { isOpen, selectedProduct, openModal, close } = useProductModal()

  const featuredProducts = products.slice(0, 2)
  const gridProducts = products.slice(2, 5)
  const isEmpty = products.length === 0

  return (
    <section
      id="mens-collection"
      className={cn('bg-[#FAF6F1]', 'py-20 md:py-32')}
    >
      {/* Editorial Banner */}
      <AnimatedSection direction="none" delay={0}>
        <div
          className={cn(
            'relative w-full h-[400px] md:h-[500px]',
            'overflow-hidden mb-16 md:mb-24'
          )}
        >
          <Image
            src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=2000&auto=format&fit=crop"
            alt="Men's Collection — STANCY"
            fill
            unoptimized
            className="object-cover"
            priority
          />

          <div
            className={cn(
              'absolute inset-0',
              'bg-gradient-to-r',
              'from-[#3D1F5E]/80 via-[#3D1F5E]/40 to-transparent'
            )}
          />

          <div
            className={cn(
              'absolute inset-0',
              'flex flex-col justify-center',
              'container'
            )}
          >
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="editorial-label text-[#C9A84C] mb-4"
            >
              ✦ STANCY Men ✦
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className={cn(
                'font-display font-light',
                'text-4xl md:text-6xl lg:text-7xl',
                'text-[#FAF6F1] leading-tight',
                'max-w-lg'
              )}
            >
              The Men&apos;s Collection
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={cn(
                'font-body text-base md:text-lg',
                'text-[#FAF6F1]/80 mt-4',
                'max-w-md'
              )}
            >
              Dressed for every moment.
            </motion.p>
          </div>
        </div>
      </AnimatedSection>

      <div className="container">
        <SectionHeader
          label="For Him"
          title="Made for the Modern Man"
          subtitle="Fashion, fragrance, and lifestyle essentials curated for men who know their worth."
          align="center"
          theme="light"
        />

        {isEmpty ? (
          <div className={cn('flex flex-col items-center justify-center', 'py-20 gap-4')}>
            <span className="editorial-label text-[#9B8EA0]">✦ Coming Soon ✦</span>
            <p className="font-body text-sm text-[#9B8EA0]">Men&apos;s collection dropping soon.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {featuredProducts.length > 0 && (
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.12}>
                {featuredProducts.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProductCard product={product} onView={openModal} priority className="aspect-[4/5]" />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            {gridProducts.length > 0 && (
              <StaggerContainer className={cn('grid gap-6', 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3')} staggerDelay={0.1}>
                {gridProducts.map((product) => (
                  <StaggerItem key={product.id}>
                    <ProductCard product={product} onView={openModal} />
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        )}

        {!isEmpty && (
          <AnimatedSection direction="up" delay={0.3} className="flex justify-center mt-12">
            <GhostButton href="/collections/men" showArrow theme="light">
              Shop Full Men&apos;s Collection
            </GhostButton>
          </AnimatedSection>
        )}
      </div>

      <ProductModal product={selectedProduct} isOpen={isOpen} onClose={close} />
    </section>
  )
}