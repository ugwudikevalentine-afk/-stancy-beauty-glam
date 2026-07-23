import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { getRecommendWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'
import type { Recommend } from '@/types'

interface StancyRecommendsSectionProps {
  recommends: Recommend[]
}

export default function StancyRecommendsSection({
  recommends,
}: StancyRecommendsSectionProps) {
  const isEmpty = recommends.length === 0

  return (
    <section
      id="recommends"
      className={cn('bg-[#FAF6F1]', 'py-20 md:py-32')}
    >
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          label="Perfect Pairings"
          title="STANCY Recommends"
          subtitle="Our favourite combinations — curated to elevate your look, scent, and lifestyle."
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
              ✦ Coming Soon ✦
            </span>
            <p className="font-body text-sm text-[#9B8EA0]">
              Curated combinations arriving soon.
            </p>
          </div>
        ) : (
          <StaggerContainer
            className={cn(
              'grid gap-8',
              'grid-cols-1 md:grid-cols-2'
            )}
            staggerDelay={0.15}
          >
            {recommends.map((recommend) => {
              const whatsappURL = recommend.whatsapp_message
                ? `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_PRIMARY}?text=${encodeURIComponent(recommend.whatsapp_message)}`
                : getRecommendWhatsAppURL(recommend.title)

              return (
                <StaggerItem key={recommend.id}>
                  <div
                    className={cn(
                      'group relative overflow-hidden rounded-card',
                      'bg-[#FFFDF9]',
                      'border border-[#E8D5C4]',
                      'hover:border-[#C9A84C]',
                      'hover:shadow-stancyMd',
                      'transition-all duration-300'
                    )}
                  >
                    {/* Cover Image */}
                    {recommend.cover_image && (
                      <div className="relative aspect-[16/7] overflow-hidden">
                        <Image
                          src={recommend.cover_image}
                          alt={recommend.title}
                          fill
                          className={cn(
                            'object-cover',
                            'transition-transform duration-700',
                            'group-hover:scale-105'
                          )}
                        />
                        <div
                          className={cn(
                            'absolute inset-0',
                            'bg-gradient-to-t',
                            'from-[#3D1F5E]/40 to-transparent'
                          )}
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-6 flex flex-col gap-4">
                      <div>
                        <span className="editorial-label text-[#C9A84C]">
                          ✦ STANCY Recommends ✦
                        </span>
                        <h3
                          className={cn(
                            'font-display text-2xl font-light mt-2',
                            'text-[#3D1F5E]'
                          )}
                        >
                          {recommend.title}
                        </h3>
                        {recommend.description && (
                          <p
                            className={cn(
                              'font-body text-sm',
                              'text-[#9B8EA0] mt-2',
                              'leading-relaxed'
                            )}
                          >
                            {recommend.description}
                          </p>
                        )}
                      </div>

                      <WhatsAppButton
                        url={whatsappURL}
                        fullWidth
                        size="sm"
                      >
                        Get This Combination
                      </WhatsAppButton>
                    </div>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        )}
      </div>
    </section>
  )
}