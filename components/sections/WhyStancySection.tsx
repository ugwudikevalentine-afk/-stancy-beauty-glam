import { Package, Star, Truck, Heart, Sparkles } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { cn } from '@/lib/utils/cn'

const pillars = [
  {
    icon: Star,
    title: 'Affordable Luxury',
    description:
      'Premium quality products at prices that make luxury accessible to everyone — students, professionals, and gift buyers alike.',
  },
  {
    icon: Sparkles,
    title: 'Authentic Products',
    description:
      'Every product is carefully sourced and verified. What you see is exactly what you get — no compromises, no fakes.',
  },
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    description:
      'We deliver across Nigeria. Wherever you are, STANCY comes to you — fast, safe, and carefully packaged.',
  },
  {
    icon: Package,
    title: 'Carefully Curated',
    description:
      'Every item in our collection is handpicked. We do not just sell products — we curate experiences and lifestyles.',
  },
  {
    icon: Heart,
    title: 'Friendly Support',
    description:
      'We are not just a brand — we are your personal style and beauty concierge. Chat with us anytime on WhatsApp.',
  },
]

export default function WhyStancySection() {
  return (
    <section
      id="why-stancy"
      className={cn('bg-[#FAF6F1]', 'py-20 md:py-32')}
    >
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          label="Our Promise"
          title="Why Choose STANCY?"
          subtitle="We do not just sell — we curate, we care, and we deliver."
          align="center"
          theme="light"
        />

        {/* Pillars Grid */}
        <StaggerContainer
          className={cn(
            'grid gap-8',
            'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
          )}
          staggerDelay={0.1}
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon

            return (
              <StaggerItem key={pillar.title}>
                <div
                  className={cn(
                    'flex flex-col items-center text-center gap-4',
                    'p-6 rounded-card',
                    'group',
                    'hover:bg-[#E8D5C4]/40',
                    'transition-all duration-300'
                  )}
                >
                  {/* Icon Container */}
                  <div
                    className={cn(
                      'w-16 h-16 rounded-full',
                      'flex items-center justify-center',
                      'bg-[#3D1F5E]/5',
                      'border border-[#C9A84C]/30',
                      'group-hover:border-[#C9A84C]',
                      'group-hover:bg-[#3D1F5E]/10',
                      'transition-all duration-300'
                    )}
                  >
                    <Icon
                      size={24}
                      className={cn(
                        'text-[#C9A84C]',
                        'transition-transform duration-300',
                        'group-hover:scale-110'
                      )}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className={cn(
                      'font-display text-xl font-light',
                      'text-[#3D1F5E]'
                    )}
                  >
                    {pillar.title}
                  </h3>

                  {/* Gold accent line */}
                  <div
                    className={cn(
                      'w-8 h-px bg-[#C9A84C]',
                      'transition-all duration-300',
                      'group-hover:w-16'
                    )}
                  />

                  {/* Description */}
                  <p
                    className={cn(
                      'font-body text-sm',
                      'text-[#9B8EA0] leading-relaxed'
                    )}
                  >
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* Bottom Trust Bar */}
        <div
          className={cn(
            'mt-16 pt-12 border-t border-[#E8D5C4]',
            'flex flex-wrap items-center justify-center gap-8 md:gap-16'
          )}
        >
          {[
            { value: '100+', label: 'Products Available' },
            { value: '500+', label: 'Happy Customers' },
            { value: '24/7', label: 'Support Available' },
            { value: '5★', label: 'Average Rating' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1"
            >
              <span
                className={cn(
                  'font-display text-4xl font-light',
                  'text-[#3D1F5E]'
                )}
              >
                {stat.value}
              </span>
              <span className="font-body text-xs text-[#9B8EA0] tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}