'use client'

import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'
import ImageWithFallback from '@/components/ui/ImageWithFallback'
import { cn } from '@/lib/utils/cn'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  onView: (product: Product) => void
  className?: string
  priority?: boolean
}

// Availability badge styles
const availabilityConfig = {
  available: {
    label: 'Available',
    dot: 'bg-green-400',
    text: 'text-green-700',
  },
  'sold-out': {
    label: 'Sold Out',
    dot: 'bg-red-400',
    text: 'text-red-700',
  },
  'coming-soon': {
    label: 'Coming Soon',
    dot: 'bg-yellow-400',
    text: 'text-yellow-700',
  },
}

// Category display labels
const categoryLabels: Record<string, string> = {
  mens: "Men's",
  womens: "Women's",
  fragrance: 'Fragrance',
  skincare: 'Skincare',
  diffuser: 'Diffuser',
  'gift-set': 'Gift Set',
  accessories: 'Accessories',
  beauty: 'Beauty',
}

export default function ProductCard({
  product,
  onView,
  className,
  priority = false,
}: ProductCardProps) {
  const availability = availabilityConfig[product.availability]
  const categoryLabel = categoryLabels[product.category] || product.category
  const mainImage = product.images?.[0]

  return (
    <motion.div
      className={cn(
        'group relative bg-[#FFFDF9] rounded-card overflow-hidden',
        'shadow-stancySm hover:shadow-stancyMd',
        'transition-shadow duration-300 cursor-pointer',
        className
      )}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      onClick={() => onView(product)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#F2E8E1]">
        <ImageWithFallback
          src={mainImage}
          alt={product.name}
          fill
          priority={priority}
          className="transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay on hover */}
        <motion.div
          className={cn(
            'absolute inset-0',
            'bg-[#3D1F5E]/20',
            'flex items-center justify-center',
            'opacity-0 group-hover:opacity-100',
            'transition-opacity duration-300'
          )}
        >
          <motion.div
            className={cn(
              'bg-[#FAF6F1] text-[#3D1F5E]',
              'rounded-full p-3',
              'shadow-stancyMd'
            )}
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <Eye size={20} />
          </motion.div>
        </motion.div>

        {/* Gold border on hover */}
        <div
          className={cn(
            'absolute inset-0 rounded-card',
            'border-2 border-transparent',
            'group-hover:border-[#C9A84C]',
            'transition-colors duration-300',
            'pointer-events-none'
          )}
        />

        {/* Category Tag */}
        <div className="absolute top-3 left-3">
          <span
            className={cn(
              'editorial-label',
              'bg-[#FAF6F1]/90 text-[#3D1F5E]',
              'px-2 py-1 rounded-sm',
              'backdrop-blur-sm'
            )}
          >
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-2">
        {/* Product Name */}
        <h3
          className={cn(
            'font-display text-lg font-light',
            'text-[#3D1F5E] leading-tight',
            'line-clamp-2'
          )}
        >
          {product.name}
        </h3>

        {/* Price + Availability Row */}
        <div className="flex items-center justify-between">
          <span
            className={cn(
              'font-body font-medium text-base',
              'text-[#3D1F5E]'
            )}
          >
            ₦{product.price.toLocaleString()}
          </span>

          {/* Availability Dot */}
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                'w-2 h-2 rounded-full',
                availability.dot
              )}
            />
            <span
              className={cn(
                'font-body text-xs',
                availability.text
              )}
            >
              {availability.label}
            </span>
          </div>
        </div>

        {/* View Details */}
        <div
          className={cn(
            'pt-2 border-t border-[#E8D5C4]',
            'flex items-center justify-between'
          )}
        >
          <span
            className={cn(
              'font-body text-xs tracking-widest uppercase',
              'text-[#9B8EA0]',
              'group-hover:text-[#C9A84C]',
              'transition-colors duration-300'
            )}
          >
            View Details
          </span>
          <Eye
            size={14}
            className={cn(
              'text-[#9B8EA0]',
              'group-hover:text-[#C9A84C]',
              'transition-colors duration-300'
            )}
          />
        </div>
      </div>
    </motion.div>
  )
}