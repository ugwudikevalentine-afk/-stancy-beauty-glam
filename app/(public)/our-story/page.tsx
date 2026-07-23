import Image from 'next/image'
import type { Metadata } from 'next'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { getGeneralWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'Learn about STANCY — born from a passion for beauty and confidence.',
}

export default function OurStoryPage() {
  const whatsappURL = getGeneralWhatsAppURL()

  const values = [
    {
      title: 'Authenticity',
      desc: 'Every product we carry is genuine and carefully verified. We stand behind everything we sell.',
    },
    {
      title: 'Accessibility',
      desc: 'Luxury should not be exclusive. We make premium products accessible to everyone.',
    },
    {
      title: 'Confidence',
      desc: 'Our mission is to help you feel unstoppable. Looking good starts with feeling good.',
    },
    {
      title: 'Community',
      desc: 'STANCY is more than a brand — it is a community of people who celebrate style and self-expression.',
    },
  ]

  return (
    <div className="bg-[#FAF6F1] pt-20">
      {/* Hero */}
      <section
        className={cn(
          'relative w-full h-[60vh]',
          'flex items-center justify-center',
          'overflow-hidden'
        )}
      >
        <Image
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2000&auto=format&fit=crop"
          alt="Our Story — STANCY"
          fill
          className="object-cover"
          priority
        />
        <div
          className={cn(
            'absolute inset-0',
            'bg-gradient-to-b',
            'from-[#3D1F5E]/60 to-[#3D1F5E]/80'
          )}
        />
        <div className="relative z-10 text-center flex flex-col items-center gap-4">
          <span className="editorial-label text-[#C9A84C]">
            ✦ Our Story ✦
          </span>
          <h1
            className={cn(
              'font-display font-light',
              'text-4xl md:text-6xl',
              'text-[#FAF6F1] leading-tight'
            )}
          >
            Born From Passion
          </h1>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-20 md:py-32">
        <div className="container max-w-4xl">
          <div className="flex flex-col gap-16">

            {/* Opening */}
            <AnimatedSection direction="up" delay={0}>
              <div className="flex flex-col gap-6">
                <h2
                  className={cn(
                    'font-display font-light',
                    'text-3xl md:text-4xl',
                    'text-[#3D1F5E]'
                  )}
                >
                  We believe confidence is the best thing you can wear.
                </h2>
                <div className="gold-divider w-24" />
                <p className="font-body text-base md:text-lg text-[#2C2C2C] leading-relaxed">
                  STANCY's Beauty Glam was born from a deep love of beauty
                  and a simple but powerful belief — that every person
                  deserves to look good, smell good, and feel completely
                  unstoppable. Not someday. Every day.
                </p>
                <p className="font-body text-base text-[#9B8EA0] leading-relaxed">
                  What started as a passion project quickly became something
                  bigger. We saw people searching for quality products that
                  didn't cost a fortune, and we knew we could bridge that gap.
                  So we built STANCY — a carefully curated brand experience
                  that brings together fashion, fragrances, skincare, diffusers,
                  gift sets, and lifestyle essentials in one place.
                </p>
              </div>
            </AnimatedSection>

            {/* Mission */}
            <AnimatedSection direction="up" delay={0.1}>
              <div
                className={cn(
                  'bg-[#3D1F5E] rounded-card p-8 md:p-12',
                  'flex flex-col gap-4'
                )}
              >
                <span className="editorial-label text-[#C9A84C]">
                  ✦ Our Mission ✦
                </span>
                <blockquote
                  className={cn(
                    'font-display italic font-light',
                    'text-2xl md:text-3xl',
                    'text-[#FAF6F1] leading-relaxed'
                  )}
                >
                  &ldquo;To help people look good, smell good,
                  and feel unstoppable — every single day.&rdquo;
                </blockquote>
              </div>
            </AnimatedSection>

            {/* Values */}
            <div className="flex flex-col gap-8">
              <AnimatedSection direction="up" delay={0}>
                <h2
                  className={cn(
                    'font-display font-light',
                    'text-3xl md:text-4xl',
                    'text-[#3D1F5E]'
                  )}
                >
                  What We Stand For
                </h2>
              </AnimatedSection>

              <StaggerContainer
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                staggerDelay={0.1}
              >
                {values.map((value) => (
                  <StaggerItem key={value.title}>
                    <div
                      className={cn(
                        'p-6 rounded-card',
                        'border border-[#E8D5C4]',
                        'hover:border-[#C9A84C]',
                        'transition-all duration-300'
                      )}
                    >
                      <h3
                        className={cn(
                          'font-display text-xl font-light',
                          'text-[#3D1F5E] mb-2'
                        )}
                      >
                        {value.title}
                      </h3>
                      <div className="gold-divider w-12 mb-3" />
                      <p className="font-body text-sm text-[#9B8EA0] leading-relaxed">
                        {value.desc}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* CTA */}
            <AnimatedSection
              direction="up"
              delay={0.2}
              className="flex flex-col items-center gap-4 text-center"
            >
              <h2
                className={cn(
                  'font-display font-light',
                  'text-3xl md:text-4xl',
                  'text-[#3D1F5E]'
                )}
              >
                Ready to Experience STANCY?
              </h2>
              <p className="font-body text-sm text-[#9B8EA0]">
                Chat with us and let us help you find exactly what you need.
              </p>
              <WhatsAppButton url={whatsappURL} size="lg">
                Start a Conversation
              </WhatsAppButton>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  )
}