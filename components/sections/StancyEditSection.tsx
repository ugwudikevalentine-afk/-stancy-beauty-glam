import Image from 'next/image'
import SectionHeader from '@/components/ui/SectionHeader'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { getEditWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'
import type { StancyEdit } from '@/types'

interface StancyEditSectionProps {
  edits: StancyEdit[]
}

export default function StancyEditSection({
  edits,
}: StancyEditSectionProps) {
  const isEmpty = edits.length === 0

  return (
    <section
      id="stancy-edit"
      className={cn('bg-[#3D1F5E]', 'py-20 md:py-32')}
    >
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          label="Seasonal Selections"
          title="The STANCY Edit"
          subtitle="Curated collections for every season, occasion, and mood."
          align="center"
          theme="dark"
        />

        {isEmpty ? (
          /* Empty State */
          <div
            className={cn(
              'flex flex-col items-center justify-center',
              'py-20 gap-4'
            )}
          >
            <span className="editorial-label text-[#C9A84C]">
              ✦ Coming Soon ✦
            </span>
            <p className="font-body text-sm text-[#9B8EA0]">
              Seasonal edits are being curated. Check back soon.
            </p>
          </div>
        ) : (
          <StaggerContainer
            className={cn(
              'grid gap-6',
              'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            )}
            staggerDelay={0.12}
          >
            {edits.map((edit) => {
              const whatsappURL = edit.whatsapp_message
                ? `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_PRIMARY}?text=${encodeURIComponent(edit.whatsapp_message)}`
                : getEditWhatsAppURL(edit.title)

              return (
                <StaggerItem key={edit.id}>
                  <div
                    className={cn(
                      'group relative overflow-hidden rounded-card',
                      'bg-[#FAF6F1]/5',
                      'border border-[#C9A84C]/20',
                      'hover:border-[#C9A84C]/60',
                      'transition-all duration-300'
                    )}
                  >
                    {/* Cover Image */}
                    <div className="relative aspect-[3/2] overflow-hidden">
                      {edit.cover_image ? (
                        <Image
                          src={edit.cover_image}
                          alt={edit.title}
                          fill
                          className={cn(
                            'object-cover',
                            'transition-transform duration-700',
                            'group-hover:scale-105'
                          )}
                        />
                      ) : (
                        <div
                          className={cn(
                            'w-full h-full',
                            'bg-gradient-to-br',
                            'from-[#9B8EA0]/30 to-[#C9A84C]/20',
                            'flex items-center justify-center'
                          )}
                        >
                          <span className="editorial-label text-[#C9A84C]">
                            {edit.title}
                          </span>
                        </div>
                      )}

                      {/* Overlay */}
                      <div
                        className={cn(
                          'absolute inset-0',
                          'bg-gradient-to-t',
                          'from-[#3D1F5E]/80 to-transparent'
                        )}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col gap-4">
                      <div>
                        <span className="editorial-label text-[#C9A84C]">
                          ✦ The Edit ✦
                        </span>
                        <h3
                          className={cn(
                            'font-display text-2xl font-light mt-2',
                            'text-[#FAF6F1]'
                          )}
                        >
                          {edit.title}
                        </h3>
                        {edit.subtitle && (
                          <p className="font-body text-sm text-[#9B8EA0] mt-2">
                            {edit.subtitle}
                          </p>
                        )}
                      </div>

                      <WhatsAppButton
                        url={whatsappURL}
                        fullWidth
                        size="sm"
                      >
                        Shop This Edit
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