'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ImageWithFallback from '@/components/ui/ImageWithFallback'
import { cn } from '@/lib/utils/cn'

interface ProductImageGalleryProps {
  images: string[]
  productName: string
}

export default function ProductImageGallery({
  images,
  productName,
}: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const hasMultiple = images.length > 1

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length)
  }

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Main Image */}
      <div
        className={cn(
          'relative aspect-[4/5] rounded-card overflow-hidden',
          'bg-[#F2E8E1]'
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <ImageWithFallback
              src={images[activeIndex]}
              alt={`${productName} - Image ${activeIndex + 1}`}
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        {hasMultiple && (
          <>
            <button
              onClick={goPrev}
              className={cn(
                'absolute left-3 top-1/2 -translate-y-1/2',
                'bg-[#FAF6F1]/90 text-[#3D1F5E]',
                'rounded-full p-2',
                'shadow-stancySm',
                'hover:bg-[#FAF6F1] transition-all duration-200',
                'backdrop-blur-sm'
              )}
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={goNext}
              className={cn(
                'absolute right-3 top-1/2 -translate-y-1/2',
                'bg-[#FAF6F1]/90 text-[#3D1F5E]',
                'rounded-full p-2',
                'shadow-stancySm',
                'hover:bg-[#FAF6F1] transition-all duration-200',
                'backdrop-blur-sm'
              )}
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Image Counter */}
        {hasMultiple && (
          <div
            className={cn(
              'absolute bottom-3 right-3',
              'bg-[#3D1F5E]/70 text-[#FAF6F1]',
              'px-2 py-1 rounded-full',
              'font-body text-xs',
              'backdrop-blur-sm'
            )}
          >
            {activeIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {hasMultiple && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'relative flex-shrink-0',
                'w-16 h-16 rounded-lg overflow-hidden',
                'border-2 transition-all duration-200',
                activeIndex === index
                  ? 'border-[#C9A84C] shadow-stancyGold'
                  : 'border-transparent opacity-60 hover:opacity-100'
              )}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`View image ${index + 1}`}
            >
              <ImageWithFallback
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
            </motion.button>
          ))}
        </div>
      )}
    </div>
  )
}