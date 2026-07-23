'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import PrimaryButton from '@/components/ui/PrimaryButton'
import SecondaryButton from '@/components/ui/SecondaryButton'
import { getGeneralWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'
import type { Banner } from '@/types'

interface HeroSectionProps {
  banners?: Banner[]
}

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2000&auto=format&fit=crop'

export default function HeroSection({ banners = [] }: HeroSectionProps) {
  const whatsappURL = getGeneralWhatsAppURL()
  const [currentIndex, setCurrentIndex] = useState(0)

  const activeBanners = banners.filter((b) => b.is_active)
  const hasActiveBanners = activeBanners.length > 0

  // Auto-rotate banners every 5 seconds
  useEffect(() => {
    if (activeBanners.length <= 1) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === activeBanners.length - 1 ? 0 : prev + 1
      )
    }, 5000)
    return () => clearInterval(interval)
  }, [activeBanners.length])

  const currentBanner = activeBanners[currentIndex]

  return (
    <section
      className={cn(
        'relative w-full h-[100svh]',
        'flex items-center justify-center',
        'overflow-hidden'
      )}
    >
      {/* Background — Banner or Default Image */}
      <AnimatePresence mode="wait">
        {hasActiveBanners ? (
          <motion.div
            key={currentBanner?.id || 'banner'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <Image
              src={currentBanner.image_url}
              alt={currentBanner.title || 'STANCY Banner'}
              fill
              className="object-cover object-center"
              priority
              sizes="100vw"
            />
          </motion.div>
        ) : (
          <motion.div
            key="default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className={cn(
              'absolute inset-0',
              'bg-[url("https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2000&auto=format&fit=crop")]',
              'bg-cover bg-center'
            )}
          />
        )}
      </AnimatePresence>

      {/* Overlay */}
      <div
        className={cn(
          'absolute inset-0',
          'bg-gradient-to-b',
          'from-[#3D1F5E]/40 via-[#3D1F5E]/50 to-[#3D1F5E]/70'
        )}
      />

      {/* Content */}
      <div className="relative z-10 container text-center flex flex-col items-center gap-6">

        {/* Editorial Label */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="editorial-label text-[#C9A84C]"
        >
          ✦ STANCY&apos;s Beauty Glam ✦
        </motion.span>

        {/* Main Headline — from banner or default */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className={cn(
            'font-display font-light',
            'text-4xl md:text-6xl lg:text-7xl',
            'text-[#FAF6F1] leading-tight',
            'max-w-4xl'
          )}
        >
          {hasActiveBanners && currentBanner?.title ? (
            currentBanner.title
          ) : (
            <>
              Look Good.
              <br />
              Smell Good.
              <br />
              Feel Unstoppable.
            </>
          )}
        </motion.h1>

        {/* Subtitle — from banner or default tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className={cn(
            'font-display italic',
            'text-lg md:text-2xl',
            'text-[#C9A84C]'
          )}
        >
          {hasActiveBanners && currentBanner?.subtitle
            ? currentBanner.subtitle
            : 'Your Glow. Your Story.'}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="flex flex-col sm:flex-row gap-4 mt-4"
        >
          <PrimaryButton href="/#collections">
            {hasActiveBanners && currentBanner?.cta_primary
              ? currentBanner.cta_primary
              : 'Explore Collections'}
          </PrimaryButton>

          <SecondaryButton href={whatsappURL} theme="dark">
            {hasActiveBanners && currentBanner?.cta_secondary
              ? currentBanner.cta_secondary
              : 'Chat on WhatsApp'}
          </SecondaryButton>
        </motion.div>

        {/* Banner Dots — only show if multiple banners */}
        {activeBanners.length > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex items-center gap-2 mt-4"
          >
            {activeBanners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={cn(
                  'transition-all duration-300',
                  index === currentIndex
                    ? 'w-6 h-1.5 bg-[#C9A84C] rounded-full'
                    : 'w-1.5 h-1.5 bg-[#FAF6F1]/40 rounded-full hover:bg-[#FAF6F1]/70'
                )}
              />
            ))}
          </motion.div>
        )}

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 flex flex-col items-center gap-2"
        >
          <span className="text-[#FAF6F1]/60 text-xs tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-[1px] h-6 bg-[#FAF6F1]/60"
          />
        </motion.div>
      </div>
    </section>
  )
}