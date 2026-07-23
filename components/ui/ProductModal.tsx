'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Tag, Package } from 'lucide-react'
import ProductImageGallery from '@/components/ui/ProductImageGallery'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import GhostButton from '@/components/ui/GhostButton'
import { getProductWhatsAppURL, getGeneralWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'
import type { Product } from '@/types'

interface ProductModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

// Category display labels
const categoryLabels: Record<string, string> = {
  mens: "Men's Collection",
  womens: "Women's Collection",
  fragrance: 'Fragrance & Perfume',
  skincare: 'Skincare',
  diffuser: 'Diffuser',
  'gift-set': 'Gift Set',
  accessories: 'Accessories',
  beauty: 'Beauty Essentials',
}

// Availability config
const availabilityConfig = {
  available: {
    label: 'In Stock — Available Now',
    dot: 'bg-green-400',
    text: 'text-green-700',
  },
  'sold-out': {
    label: 'Currently Sold Out',
    dot: 'bg-red-400',
    text: 'text-red-600',
  },
  'coming-soon': {
    label: 'Coming Soon',
    dot: 'bg-yellow-400',
    text: 'text-yellow-700',
  },
}

export default function ProductModal({
  product,
  isOpen,
  onClose,
}: ProductModalProps) {
  if (!product) return null

  const availability = availabilityConfig[product.availability]
  const categoryLabel =
    categoryLabels[product.category] || product.category
  const whatsappURL = getProductWhatsAppURL(product)
  const questionURL = getGeneralWhatsAppURL()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className={cn(
              'fixed inset-0 z-50',
              'bg-[#3D1F5E]/50 backdrop-blur-sm'
            )}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <div
            className={cn(
              'fixed inset-0 z-50',
              'flex items-center justify-center',
              'p-4 md:p-8'
            )}
          >
            <motion.div
              className={cn(
                'relative w-full max-w-4xl max-h-[90vh]',
                'bg-[#FFFDF9] rounded-modal',
                'shadow-stancyLg overflow-hidden',
                'flex flex-col'
              )}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className={cn(
                  'absolute top-4 right-4 z-10',
                  'bg-[#FAF6F1] text-[#3D1F5E]',
                  'rounded-full p-2',
                  'shadow-stancySm',
                  'hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
                  'transition-all duration-200'
                )}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  {/* Left — Image Gallery */}
                  <div className="p-6 md:p-8 bg-[#FAF6F1]">
                    <ProductImageGallery
                      images={
                        product.images?.length > 0
                          ? product.images
                          : []
                      }
                      productName={product.name}
                    />
                  </div>

                  {/* Right — Product Details */}
                  <div className="p-6 md:p-8 flex flex-col gap-5">
                    {/* Category Tag */}
                    <div className="flex items-center gap-2">
                      <Tag
                        size={12}
                        className="text-[#C9A84C]"
                      />
                      <span className="editorial-label">
                        {categoryLabel}
                      </span>
                    </div>

                    {/* Product Name */}
                    <h2
                      className={cn(
                        'font-display font-light',
                        'text-3xl md:text-4xl',
                        'text-[#3D1F5E] leading-tight'
                      )}
                    >
                      {product.name}
                    </h2>

                    {/* Price */}
                    <div className="flex items-baseline gap-2">
                      <span
                        className={cn(
                          'font-body font-medium',
                          'text-3xl text-[#3D1F5E]'
                        )}
                      >
                        ₦{product.price.toLocaleString()}
                      </span>
                    </div>

                    {/* Gold Divider */}
                    <div className="gold-divider" />

                    {/* Description */}
                    <p
                      className={cn(
                        'font-body text-sm md:text-base',
                        'text-[#2C2C2C] leading-relaxed'
                      )}
                    >
                      {product.description}
                    </p>

                    {/* Availability */}
                    <div
                      className={cn(
                        'flex items-center gap-2',
                        'p-3 rounded-lg',
                        'bg-[#FAF6F1]'
                      )}
                    >
                      <Package
                        size={14}
                        className={availability.text}
                      />
                      <span
                        className={cn(
                          'font-body text-xs tracking-wide',
                          availability.text
                        )}
                      >
                        {availability.label}
                      </span>
                      <span
                        className={cn(
                          'ml-auto w-2 h-2 rounded-full',
                          availability.dot
                        )}
                      />
                    </div>

                    {/* WhatsApp CTA */}
                    <div className="flex flex-col gap-3 pt-2">
                      <WhatsAppButton
                        url={whatsappURL}
                        fullWidth
                        size="lg"
                      >
                        Order via WhatsApp
                      </WhatsAppButton>

                      <GhostButton
                        href={questionURL}
                        className="justify-center text-[#9B8EA0]"
                        showArrow={false}
                      >
                        Ask a Question
                      </GhostButton>
                    </div>

                    {/* Delivery Note */}
                    <div
                      className={cn(
                        'border-t border-[#E8D5C4] pt-4',
                        'flex items-start gap-3'
                      )}
                    >
                      <div className="space-y-1">
                        <p className="font-body text-xs text-[#9B8EA0] leading-relaxed">
                          📦 Nationwide delivery available
                        </p>
                        <p className="font-body text-xs text-[#9B8EA0] leading-relaxed">
                          💬 Chat with us to confirm availability
                          and arrange delivery
                        </p>
                        <p className="font-body text-xs text-[#9B8EA0] leading-relaxed">
                          ✦ Authentic products — STANCY guaranteed
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}