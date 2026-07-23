import { motion } from 'framer-motion'
import SectionHeader from '@/components/ui/SectionHeader'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { getGiftWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'
import type { GiftOccasion } from '@/types'

const giftOptions: {
  occasion: GiftOccasion
  emoji: string
  title: string
  subtitle: string
  color: string
}[] = [
  {
    occasion: 'him',
    emoji: '👔',
    title: 'Gift for Him',
    subtitle: 'Fashion, fragrance & lifestyle',
    color: 'from-[#3D1F5E] to-[#5B3085]',
  },
  {
    occasion: 'her',
    emoji: '👗',
    title: 'Gift for Her',
    subtitle: 'Beauty, fashion & elegance',
    color: 'from-[#9B8EA0] to-[#C9A84C]',
  },
  {
    occasion: 'birthday',
    emoji: '🎂',
    title: 'Birthday Gift',
    subtitle: 'Make their day unforgettable',
    color: 'from-[#C9A84C] to-[#E8D5C4]',
  },
  {
    occasion: 'anniversary',
    emoji: '💍',
    title: 'Anniversary Gift',
    subtitle: 'Celebrate love beautifully',
    color: 'from-[#3D1F5E] to-[#9B8EA0]',
  },
  {
    occasion: 'wedding',
    emoji: '💒',
    title: 'Wedding Gift',
    subtitle: 'Perfect gifts for the big day',
    color: 'from-[#C9A84C] to-[#9B8EA0]',
  },
  {
    occasion: 'just-because',
    emoji: '🌸',
    title: 'Just Because',
    subtitle: 'Surprise someone special',
    color: 'from-[#9B8EA0] to-[#3D1F5E]',
  },
]

export default function GiftConciergSection() {
  return (
    <section
      id="gift-concierge"
      className={cn('bg-[#F2E8E1]', 'py-20 md:py-32')}
    >
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          label="Gift Concierge"
          title="The Perfect Gift — Every Time"
          subtitle="Let us help you find the ideal gift for every person and every occasion."
          align="center"
          theme="light"
        />

        {/* Gift Options Grid */}
        <StaggerContainer
          className={cn(
            'grid gap-6',
            'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          )}
          staggerDelay={0.1}
        >
          {giftOptions.map((gift) => {
            const whatsappURL = getGiftWhatsAppURL(gift.occasion)

            return (
              <StaggerItem key={gift.occasion}>
                <a
                  href={whatsappURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'group flex flex-col gap-5',
                    'p-8 rounded-card',
                    'bg-[#FAF6F1]',
                    'border border-[#E8D5C4]',
                    'hover:border-[#C9A84C]',
                    'hover:shadow-stancyGold',
                    'transition-all duration-300',
                    'cursor-pointer'
                  )}
                >
                  {/* Emoji Icon */}
                  <div
                    className={cn(
                      'w-16 h-16 rounded-full',
                      `bg-gradient-to-br ${gift.color}`,
                      'flex items-center justify-center',
                      'text-3xl',
                      'shadow-stancySm',
                      'transition-transform duration-300',
                      'group-hover:scale-110'
                    )}
                  >
                    {gift.emoji}
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-1">
                    <h3
                      className={cn(
                        'font-display text-xl font-light',
                        'text-[#3D1F5E]'
                      )}
                    >
                      {gift.title}
                    </h3>
                    <p className="font-body text-sm text-[#9B8EA0]">
                      {gift.subtitle}
                    </p>
                  </div>

                  {/* CTA Row */}
                  <div
                    className={cn(
                      'flex items-center gap-2 pt-2',
                      'border-t border-[#E8D5C4]'
                    )}
                  >
                    <span
                      className={cn(
                        'font-body text-xs tracking-widest uppercase',
                        'text-[#25D366]',
                        'group-hover:text-[#20BA5A]'
                      )}
                    >
                      Chat on WhatsApp
                    </span>
                    <span className="text-[#25D366] ml-auto">→</span>
                  </div>
                </a>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* Bottom Note */}
        <AnimatedSection
          direction="up"
          delay={0.4}
          className="text-center mt-12"
        >
          <p className="font-body text-sm text-[#9B8EA0]">
            Not sure what to get? Chat with us and we will personally
            help you choose the perfect gift. ✦
          </p>
        </AnimatedSection>
      </div>
    </section>
  )
}