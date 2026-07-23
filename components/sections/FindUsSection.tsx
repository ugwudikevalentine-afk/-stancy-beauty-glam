import {
  MapPin,
  Clock,
  Package,
  Phone,
  Mail,
  MessageCircle,
} from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { getGeneralWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'

const contactDetails = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Futo / Umuchima, Imo State',
    sub: 'Nationwide delivery available',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Available Daily',
    sub: 'Closed on Sundays',
  },
  {
    icon: Package,
    label: 'Delivery',
    value: 'Nationwide Delivery',
    sub: 'We deliver across Nigeria',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '09054573906',
    sub: 'Call or WhatsApp',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '08089897348',
    sub: 'Primary contact',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'Okeaguconstance89@gmail.com',
    sub: 'For enquiries',
  },
]

export default function FindUsSection() {
  const whatsappURL = getGeneralWhatsAppURL()

  return (
    <section
      id="find-us"
      className={cn('bg-[#E8D5C4]', 'py-20 md:py-32')}
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — Info */}
          <div className="flex flex-col gap-8">
            <AnimatedSection direction="left" delay={0}>
              <div className="flex flex-col gap-3">
                <span className="editorial-label">
                  ✦ Visit Us ✦
                </span>
                <h2
                  className={cn(
                    'font-display font-light',
                    'text-4xl md:text-5xl',
                    'text-[#3D1F5E] leading-tight'
                  )}
                >
                  Find Us
                </h2>
                <div className="gold-divider w-24" />
                <p className="font-body text-base text-[#9B8EA0] leading-relaxed">
                  Based in Futo/Umuchima — delivering luxury to
                  your doorstep across Nigeria.
                </p>
              </div>
            </AnimatedSection>

            {/* Contact Details Grid */}
            <StaggerContainer
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              staggerDelay={0.1}
            >
              {contactDetails.map((detail) => {
                const Icon = detail.icon

                return (
                  <StaggerItem key={detail.label}>
                    <div
                      className={cn(
                        'flex items-start gap-4',
                        'p-4 rounded-card',
                        'bg-[#FAF6F1]/60',
                        'border border-[#C9A84C]/20',
                        'hover:border-[#C9A84C]/60',
                        'hover:bg-[#FAF6F1]',
                        'transition-all duration-300'
                      )}
                    >
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full flex-shrink-0',
                          'bg-[#3D1F5E]/10',
                          'flex items-center justify-center'
                        )}
                      >
                        <Icon
                          size={16}
                          className="text-[#C9A84C]"
                        />
                      </div>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="editorial-label text-[#9B8EA0]">
                          {detail.label}
                        </span>
                        <span
                          className={cn(
                            'font-body text-sm font-medium',
                            'text-[#3D1F5E] truncate'
                          )}
                        >
                          {detail.value}
                        </span>
                        <span className="font-body text-xs text-[#9B8EA0]">
                          {detail.sub}
                        </span>
                      </div>
                    </div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>

            {/* WhatsApp CTA */}
            <AnimatedSection direction="up" delay={0.5}>
              <WhatsAppButton url={whatsappURL} size="md">
                Chat With Us on WhatsApp
              </WhatsAppButton>
            </AnimatedSection>
          </div>

          {/* Right — Brand Visual */}
          <AnimatedSection direction="right" delay={0.2}>
            <div
              className={cn(
                'relative w-full aspect-square',
                'rounded-card overflow-hidden',
                'bg-[#3D1F5E]',
                'flex flex-col items-center justify-center',
                'gap-6 p-12 text-center'
              )}
            >
              {/* Background pattern */}
              <div
                className={cn(
                  'absolute inset-0 opacity-10',
                  'bg-[radial-gradient(circle_at_50%_50%,#C9A84C,transparent_70%)]'
                )}
              />

              <span className="editorial-label text-[#C9A84C] relative z-10">
                ✦ STANCY's Beauty Glam ✦
              </span>

              <h3
                className={cn(
                  'font-display font-light relative z-10',
                  'text-4xl md:text-5xl',
                  'text-[#FAF6F1] leading-tight'
                )}
              >
                Your Glow.
                <br />
                Your Story.
              </h3>

              <div className="gold-divider w-24 relative z-10" />

              <p
                className={cn(
                  'font-body text-sm relative z-10',
                  'text-[#9B8EA0] leading-relaxed'
                )}
              >
                Look good. Smell good. Feel unstoppable.
              </p>

              {/* TikTok Links */}
              <div
                className={cn(
                  'relative z-10',
                  'flex flex-col gap-2 text-center'
                )}
              >
                <span className="editorial-label text-[#C9A84C]">
                  Follow Us
                </span>
                <a
                  href="https://tiktok.com/@StancyBeautyGlam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'font-body text-sm',
                    'text-[#FAF6F1]/70',
                    'hover:text-[#C9A84C]',
                    'transition-colors duration-300'
                  )}
                >
                  @StancyBeautyGlam
                </a>
                <a
                  href="https://tiktok.com/@StancyNutriBlend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'font-body text-sm',
                    'text-[#FAF6F1]/70',
                    'hover:text-[#C9A84C]',
                    'transition-colors duration-300'
                  )}
                >
                  @StancyNutriBlend
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}