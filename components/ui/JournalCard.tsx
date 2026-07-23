'use client'

import { motion } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'
import ImageWithFallback from '@/components/ui/ImageWithFallback'
import { cn } from '@/lib/utils/cn'
import type { JournalPost } from '@/types'

interface JournalCardProps {
  post: JournalPost
  variant?: 'hero' | 'grid' | 'split'
  className?: string
}

// Category display labels
const categoryLabels: Record<string, string> = {
  styling: 'Styling',
  'scent-stories': 'Scent Stories',
  'new-arrivals': 'New Arrivals',
  'behind-brand': 'Behind The Brand',
  seasonal: 'Seasonal',
  'gift-guide': 'Gift Guide',
  customer: 'Customer Feature',
}

export default function JournalCard({
  post,
  variant = 'grid',
  className,
}: JournalCardProps) {
  const categoryLabel = post.category
    ? categoryLabels[post.category] || post.category
    : 'Journal'

  const isVideo = post.media_type === 'video'

  // ─────────────────────────────────────────
  // HERO VARIANT (Full width featured post)
  // ─────────────────────────────────────────

  if (variant === 'hero') {
    return (
      <motion.article
        className={cn(
          'group relative w-full overflow-hidden rounded-card',
          'cursor-pointer',
          className
        )}
        whileHover={{ scale: 1.005 }}
        transition={{ duration: 0.4 }}
      >
        {/* Image */}
        <div className="relative w-full h-[400px] md:h-[500px]">
          <ImageWithFallback
            src={post.cover_image}
            alt={post.title}
            fill
            priority
            className="transition-transform duration-700 group-hover:scale-105"
          />

          {/* Gradient Overlay */}
          <div
            className={cn(
              'absolute inset-0',
              'bg-gradient-to-t from-[#3D1F5E]/80 via-[#3D1F5E]/20 to-transparent'
            )}
          />

          {/* Video Play Icon */}
          {isVideo && (
            <div
              className={cn(
                'absolute inset-0 flex items-center justify-center'
              )}
            >
              <div
                className={cn(
                  'bg-[#FAF6F1]/20 backdrop-blur-sm',
                  'rounded-full p-5',
                  'border border-[#FAF6F1]/30',
                  'group-hover:bg-[#FAF6F1]/30',
                  'transition-all duration-300'
                )}
              >
                <Play
                  size={32}
                  className="text-[#FAF6F1] fill-[#FAF6F1]"
                />
              </div>
            </div>
          )}

          {/* Content Overlay */}
          <div
            className={cn(
              'absolute bottom-0 left-0 right-0',
              'p-6 md:p-8'
            )}
          >
            {/* Category */}
            <span className="editorial-label text-[#C9A84C]">
              ✦ {categoryLabel} ✦
            </span>

            {/* Title */}
            <h3
              className={cn(
                'font-display font-light mt-2',
                'text-2xl md:text-4xl',
                'text-[#FAF6F1] leading-tight',
                'line-clamp-2'
              )}
            >
              {post.title}
            </h3>

            {/* Excerpt + CTA */}
            {post.excerpt && (
              <p
                className={cn(
                  'font-body text-sm mt-2',
                  'text-[#FAF6F1]/70',
                  'line-clamp-2 max-w-2xl'
                )}
              >
                {post.excerpt}
              </p>
            )}

            <div className="flex items-center gap-2 mt-4">
              <span
                className={cn(
                  'font-body text-xs tracking-widest uppercase',
                  'text-[#C9A84C]',
                  'group-hover:gap-3 transition-all duration-300'
                )}
              >
                Read More
              </span>
              <ArrowRight
                size={14}
                className={cn(
                  'text-[#C9A84C]',
                  'transition-transform duration-300',
                  'group-hover:translate-x-1'
                )}
              />
            </div>
          </div>
        </div>
      </motion.article>
    )
  }

  // ─────────────────────────────────────────
  // GRID VARIANT (3-column grid cards)
  // ─────────────────────────────────────────

  if (variant === 'grid') {
    return (
      <motion.article
        className={cn(
          'group relative overflow-hidden rounded-card',
          'cursor-pointer bg-[#3D1F5E]',
          className
        )}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <ImageWithFallback
            src={post.cover_image}
            alt={post.title}
            fill
            className="transition-transform duration-700 group-hover:scale-105"
          />

          {/* Gradient */}
          <div
            className={cn(
              'absolute inset-0',
              'bg-gradient-to-t from-[#3D1F5E]/70 to-transparent'
            )}
          />

          {/* Video Icon */}
          {isVideo && (
            <div className="absolute top-3 right-3">
              <div
                className={cn(
                  'bg-[#FAF6F1]/20 backdrop-blur-sm',
                  'rounded-full p-2',
                  'border border-[#FAF6F1]/30'
                )}
              >
                <Play
                  size={14}
                  className="text-[#FAF6F1] fill-[#FAF6F1]"
                />
              </div>
            </div>
          )}

          {/* Category */}
          <div className="absolute top-3 left-3">
            <span
              className={cn(
                'editorial-label',
                'bg-[#C9A84C]/90 text-[#3D1F5E]',
                'px-2 py-1 rounded-sm'
              )}
            >
              {categoryLabel}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-2">
          <h3
            className={cn(
              'font-display font-light text-xl',
              'text-[#FAF6F1] leading-tight',
              'line-clamp-2'
            )}
          >
            {post.title}
          </h3>

          {post.excerpt && (
            <p
              className={cn(
                'font-body text-sm',
                'text-[#9B8EA0]',
                'line-clamp-2'
              )}
            >
              {post.excerpt}
            </p>
          )}

          <div className="flex items-center gap-2 pt-1">
            <span
              className={cn(
                'font-body text-xs tracking-widest uppercase',
                'text-[#C9A84C]'
              )}
            >
              Read
            </span>
            <ArrowRight
              size={12}
              className={cn(
                'text-[#C9A84C]',
                'transition-transform duration-300',
                'group-hover:translate-x-1'
              )}
            />
          </div>
        </div>
      </motion.article>
    )
  }

  // ─────────────────────────────────────────
  // SPLIT VARIANT (2-column editorial)
  // ─────────────────────────────────────────

  return (
    <motion.article
      className={cn(
        'group relative overflow-hidden rounded-card',
        'cursor-pointer bg-[#3D1F5E]',
        className
      )}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image */}
      <div className="relative aspect-[3/2] overflow-hidden">
        <ImageWithFallback
          src={post.cover_image}
          alt={post.title}
          fill
          className="transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className={cn(
            'absolute inset-0',
            'bg-gradient-to-t from-[#3D1F5E]/60 to-transparent'
          )}
        />

        {isVideo && (
          <div className="absolute top-3 right-3">
            <div
              className={cn(
                'bg-[#FAF6F1]/20 rounded-full p-2',
                'border border-[#FAF6F1]/30 backdrop-blur-sm'
              )}
            >
              <Play
                size={14}
                className="text-[#FAF6F1] fill-[#FAF6F1]"
              />
            </div>
          </div>
        )}

        <div className="absolute top-3 left-3">
          <span
            className={cn(
              'editorial-label',
              'bg-[#C9A84C]/90 text-[#3D1F5E]',
              'px-2 py-1 rounded-sm'
            )}
          >
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-2">
        <h3
          className={cn(
            'font-display font-light text-xl',
            'text-[#FAF6F1] leading-tight',
            'line-clamp-2'
          )}
        >
          {post.title}
        </h3>

        {post.excerpt && (
          <p
            className={cn(
              'font-body text-sm',
              'text-[#9B8EA0]',
              'line-clamp-2'
            )}
          >
            {post.excerpt}
          </p>
        )}

        <div className="flex items-center gap-2 pt-1">
          <span
            className={cn(
              'font-body text-xs tracking-widest uppercase',
              'text-[#C9A84C]'
            )}
          >
            Read
          </span>
          <ArrowRight
            size={12}
            className={cn(
              'text-[#C9A84C]',
              'transition-transform duration-300',
              'group-hover:translate-x-1'
            )}
          />
        </div>
      </div>
    </motion.article>
  )
}