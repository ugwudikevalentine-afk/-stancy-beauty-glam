'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import ImageWithFallback from '@/components/ui/ImageWithFallback'
import { cn } from '@/lib/utils/cn'
import type { Story } from '@/types'

interface StoryCardProps {
  story: Story
  className?: string
}

export default function StoryCard({
  story,
  className,
}: StoryCardProps) {
  return (
    <motion.div
      className={cn(
        'relative bg-[#FFFDF9] rounded-card',
        'shadow-stancySm p-6 md:p-8',
        'flex flex-col gap-4',
        'border border-[#E8D5C4]',
        'hover:shadow-stancyMd',
        'transition-shadow duration-300',
        className
      )}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
    >
      {/* Quote Icon */}
      <div className={cn(
        'absolute top-6 right-6',
        'text-[#C9A84C]/20'
      )}>
        <Quote size={40} />
      </div>

      {/* Star Rating */}
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={cn(
              i < story.rating
                ? 'text-[#C9A84C] fill-[#C9A84C]'
                : 'text-[#E8D5C4]'
            )}
          />
        ))}
      </div>

      {/* Review Text */}
      <p className={cn(
        'font-body text-sm md:text-base',
        'text-[#2C2C2C] leading-relaxed',
        'italic flex-1'
      )}>
        &ldquo;{story.review_text}&rdquo;
      </p>

      {/* Gold Divider */}
      <div className="gold-divider" />

      {/* Customer Info */}
      <div className="flex items-center gap-3">
        {/* Customer Photo or Initial */}
        <div className={cn(
          'relative w-12 h-12 rounded-full overflow-hidden',
          'flex-shrink-0',
          'bg-gradient-to-br from-[#3D1F5E] to-[#9B8EA0]'
        )}>
          {story.image_url ? (
            <ImageWithFallback
              src={story.image_url}
              alt={story.customer_name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className={cn(
                'font-display text-lg font-light',
                'text-[#FAF6F1]'
              )}>
                {story.customer_name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
        </div>

        {/* Name + Product */}
        <div className="flex-1 min-w-0">
          <p className={cn(
            'font-body font-medium text-sm',
            'text-[#3D1F5E] truncate'
          )}>
            {story.customer_name}
          </p>
          {story.product_name && (
            <p className={cn(
              'font-body text-xs',
              'text-[#9B8EA0] truncate'
            )}>
              Purchased: {story.product_name}
            </p>
          )}
        </div>

        {/* STANCY Badge */}
        <span className="editorial-label text-[#C9A84C] flex-shrink-0">
          ✦
        </span>
      </div>
    </motion.div>
  )
}