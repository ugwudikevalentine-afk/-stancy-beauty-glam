'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import StoryCard from '@/components/ui/StoryCard'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { cn } from '@/lib/utils/cn'
import type { Story } from '@/types'

interface StancyStoriesSectionProps {
  stories: Story[]
}

export default function StancyStoriesSection({
  stories,
}: StancyStoriesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const isEmpty = stories.length === 0

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying || stories.length <= 1) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stories.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, stories.length])

  const goNext = () => {
    setIsAutoPlaying(false)
    setActiveIndex((prev) => (prev + 1) % stories.length)
  }

  const goPrev = () => {
    setIsAutoPlaying(false)
    setActiveIndex((prev) =>
      prev === 0 ? stories.length - 1 : prev - 1
    )
  }

  // Show 3 stories at a time on desktop
  const visibleStories = stories.length > 0
    ? [
        stories[activeIndex % stories.length],
        stories[(activeIndex + 1) % stories.length],
        stories[(activeIndex + 2) % stories.length],
      ].filter(Boolean)
    : []

  return (
    <section
      id="stories"
      className={cn('bg-[#FAF6F1]', 'py-20 md:py-32')}
    >
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          label="Real People"
          title="STANCY Stories"
          subtitle="Real people. Real confidence. Real STANCY."
          align="center"
          theme="light"
        />

        {isEmpty ? (
          /* Empty State */
          <div
            className={cn(
              'flex flex-col items-center justify-center',
              'py-20 gap-4'
            )}
          >
            <span className="editorial-label text-[#9B8EA0]">
              ✦ Stories Coming Soon ✦
            </span>
            <p className="font-body text-sm text-[#9B8EA0]">
              Customer stories will appear here soon.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {/* Desktop — 3 card view */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className={cn(
                  'grid gap-6',
                  'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                )}
              >
                {visibleStories.map((story, index) => (
                  <StoryCard
                    key={`${story.id}-${index}`}
                    story={story}
                  />
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            {stories.length > 1 && (
              <div
                className={cn(
                  'flex items-center justify-center gap-6'
                )}
              >
                {/* Prev Button */}
                <button
                  onClick={goPrev}
                  className={cn(
                    'w-10 h-10 rounded-full',
                    'border border-[#C9A84C]',
                    'flex items-center justify-center',
                    'text-[#3D1F5E]',
                    'hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
                    'transition-all duration-300'
                  )}
                  aria-label="Previous stories"
                >
                  <ChevronLeft size={18} />
                </button>

                {/* Dots */}
                <div className="flex items-center gap-2">
                  {stories.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setIsAutoPlaying(false)
                        setActiveIndex(index)
                      }}
                      className={cn(
                        'rounded-full transition-all duration-300',
                        activeIndex === index
                          ? 'w-6 h-2 bg-[#3D1F5E]'
                          : 'w-2 h-2 bg-[#E8D5C4] hover:bg-[#9B8EA0]'
                      )}
                      aria-label={`Go to story ${index + 1}`}
                    />
                  ))}
                </div>

                {/* Next Button */}
                <button
                  onClick={goNext}
                  className={cn(
                    'w-10 h-10 rounded-full',
                    'border border-[#C9A84C]',
                    'flex items-center justify-center',
                    'text-[#3D1F5E]',
                    'hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
                    'transition-all duration-300'
                  )}
                  aria-label="Next stories"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}