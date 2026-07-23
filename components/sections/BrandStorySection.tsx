import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import GhostButton from '@/components/ui/GhostButton'
import { cn } from '@/lib/utils/cn'

export default function BrandStorySection() {
  return (
    <section
      id="our-story"
      className={cn(
        'bg-[#FAF6F1]',
        'py-20 md:py-32'
      )}
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Image */}
          <AnimatedSection direction="left" delay={0}>
            <div className="relative">
              <div
                className={cn(
                  'relative w-full aspect-[4/5]',
                  'rounded-card overflow-hidden',
                  'shadow-stancyLg'
                )}
              >
                <Image
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1000&auto=format&fit=crop"
                  alt="STANCY's Beauty Glam — Our Story"
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Gold accent border */}
              <div
                className={cn(
                  'absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6',
                  'w-2/3 h-2/3',
                  'border-2 border-[#C9A84C]',
                  'rounded-card',
                  '-z-10'
                )}
              />

              {/* Floating badge */}
              <div
                className={cn(
                  'absolute -top-4 -left-4 md:-top-6 md:-left-6',
                  'bg-[#3D1F5E] text-[#FAF6F1]',
                  'w-24 h-24 rounded-full',
                  'flex flex-col items-center justify-center',
                  'shadow-stancyMd'
                )}
              >
                <span className="font-display text-lg font-light">
                  Born
                </span>
                <span className="font-body text-xs text-[#C9A84C]">
                  with love
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Right — Story Content */}
          <div className="flex flex-col gap-6">
            <AnimatedSection delay={0.1} direction="up">
              <span className="editorial-label">
                ✦ Our Story ✦
              </span>
            </AnimatedSection>

            <AnimatedSection delay={0.2} direction="up">
              <h2
                className={cn(
                  'font-display font-light',
                  'text-4xl md:text-5xl lg:text-6xl',
                  'text-[#3D1F5E] leading-tight'
                )}
              >
                Born from a passion for beauty and confidence.
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.3} direction="none">
              <div className="gold-divider w-24" />
            </AnimatedSection>

            <AnimatedSection delay={0.4} direction="up">
              <p
                className={cn(
                  'font-body text-base md:text-lg',
                  'text-[#2C2C2C] leading-relaxed'
                )}
              >
                STANCY was born from a deep love of beauty and the
                belief that confidence is the best thing you can wear.
                We started with a simple mission — to help people look
                good, smell good, and feel unstoppable every single day.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.5} direction="up">
              <p
                className={cn(
                  'font-body text-base',
                  'text-[#9B8EA0] leading-relaxed'
                )}
              >
                Rather than focusing on one category, we bring together
                fashion, fragrances, skincare, diffusers, gift sets, and
                lifestyle essentials into one carefully curated brand
                experience. Because you deserve more than a product —
                you deserve an experience.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.6} direction="up">
              <div
                className={cn(
                  'grid grid-cols-3 gap-6',
                  'py-6 border-t border-b border-[#E8D5C4]',
                  'my-2'
                )}
              >
                {[
                  { value: '100+', label: 'Products' },
                  { value: '500+', label: 'Happy Customers' },
                  { value: '5★', label: 'Rated Service' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p
                      className={cn(
                        'font-display text-3xl font-light',
                        'text-[#3D1F5E]'
                      )}
                    >
                      {stat.value}
                    </p>
                    <p className="font-body text-xs text-[#9B8EA0] mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.7} direction="up">
              <GhostButton href="/our-story" showArrow>
                Read Our Full Story
              </GhostButton>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}