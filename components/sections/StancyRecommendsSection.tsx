import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { getRecommendWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'
import type { Recommend, Product } from '@/types'

interface StancyRecommendsSectionProps {
  recommends: Recommend[]
  recommendedProducts: Product[]
}

// Generate WhatsApp URL per product
function getProductWhatsAppURL(product: Product): string {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_PRIMARY
  const message = encodeURIComponent(
    `Hi STANCY! I'm interested in "${product.name}" — priced at ₦${product.price.toLocaleString()}. Can you help me get it?`
  )
  return `https://wa.me/${phone}?text=${message}`
}

export default function StancyRecommendsSection({
  recommends,
  recommendedProducts,
}: StancyRecommendsSectionProps) {
  const hasCuratedRecommends = recommends.length > 0
  const hasRecommendedProducts = recommendedProducts.length > 0
  const isEmpty = !hasCuratedRecommends && !hasRecommendedProducts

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

        {/* ── Empty State ── */}
        {isEmpty && (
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
        )}

        {/* ── Curated Recommend Cards ── */}
        {hasCuratedRecommends && (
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

        {/* ── Tagged Recommended Products ── */}
        {hasRecommendedProducts && (
          <AnimatedSection direction="up" delay={0.2}>
            <div className={cn('mt-20')}>

              {/* Divider */}
              <div className={cn(
                'flex items-center gap-4 mb-12'
              )}>
                <div className="flex-1 h-px bg-[#E8D5C4]" />
                <span className="editorial-label text-[#C9A84C]">
                  ✦ Recommended Products ✦
                </span>
                <div className="flex-1 h-px bg-[#E8D5C4]" />
              </div>

              {/* Products Grid */}
              <StaggerContainer
                className={cn(
                  'grid gap-6',
                  'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                )}
                staggerDelay={0.1}
              >
                {recommendedProducts.map((product) => (
                  <StaggerItem key={product.id}>
                    <div
                      className={cn(
                        'group flex flex-col',
                        'bg-[#FFFDF9] rounded-card',
                        'border border-[#E8D5C4]',
                        'hover:border-[#C9A84C]',
                        'hover:shadow-stancyMd',
                        'overflow-hidden',
                        'transition-all duration-300'
                      )}
                    >
                      {/* Product Image */}
                      {product.images?.[0] && (
                        <div className="relative aspect-square overflow-hidden">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className={cn(
                              'object-cover',
                              'transition-transform duration-700',
                              'group-hover:scale-105'
                            )}
                          />
                        </div>
                      )}

                      {/* Product Info */}
                      <div className="p-4 flex flex-col gap-3 flex-1">
                        <div className="flex flex-col gap-1">
                          <span className="editorial-label text-[#C9A84C]">
                            ✦ Recommends ✦
                          </span>
                          <h4
                            className={cn(
                              'font-display text-base font-light',
                              'text-[#3D1F5E]',
                              'line-clamp-2'
                            )}
                          >
                            {product.name}
                          </h4>
                          <p className="font-body text-sm text-[#9B8EA0]">
                            ₦{product.price.toLocaleString()}
                          </p>
                        </div>

                        {/* WhatsApp Button per product */}
                        <WhatsAppButton
                          url={getProductWhatsAppURL(product)}
                          fullWidth
                          size="sm"
                        >
                          Order via WhatsApp
                        </WhatsAppButton>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}