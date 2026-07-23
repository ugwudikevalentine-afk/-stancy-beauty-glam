import { Camera, Shirt, Sparkles, ShoppingBag } from 'lucide-react'
import SectionHeader from '@/components/ui/SectionHeader'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { getSpecialRequestURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'

const requestTypes = [
  {
    icon: Camera,
    label: 'Photo Requests',
    desc: 'Send us a photo of what you want',
  },
  {
    icon: Shirt,
    label: 'Fashion Items',
    desc: 'Any clothing or accessories',
  },
  {
    icon: Sparkles,
    label: 'Beauty Products',
    desc: 'Skincare, makeup, and more',
  },
  {
    icon: ShoppingBag,
    label: 'Anything Else',
    desc: 'If we can source it, we will',
  },
]

export default function SpecialRequestSection() {
  const whatsappURL = getSpecialRequestURL()

  return (
    <section
      id="special-request"
      className={cn('bg-[#E8D5C4]', 'py-20 md:py-32')}
    >
      <div className="container">
        <div
          className={cn(
            'max-w-4xl mx-auto',
            'flex flex-col items-center text-center gap-10'
          )}
        >
          {/* Section Header */}
          <SectionHeader
            label="Can't Find It?"
            title="Looking For Something Special?"
            subtitle="The website is not our full catalogue. If you want something specific — send us a photo or description. If we can source it, we will."
            align="center"
            theme="light"
          />

          {/* Request Type Cards */}
          <StaggerContainer
            className={cn(
              'grid gap-4 w-full',
              'grid-cols-2 md:grid-cols-4'
            )}
            staggerDelay={0.1}
          >
            {requestTypes.map((type) => {
              const Icon = type.icon

              return (
                <StaggerItem key={type.label}>
                  <div
                    className={cn(
                      'flex flex-col items-center gap-3',
                      'p-5 rounded-card',
                      'bg-[#FAF6F1]/60',
                      'border border-[#C9A84C]/20',
                      'hover:border-[#C9A84C]/60',
                      'hover:bg-[#FAF6F1]',
                      'transition-all duration-300'
                    )}
                  >
                    <div
                      className={cn(
                        'w-12 h-12 rounded-full',
                        'bg-[#3D1F5E]/10',
                        'flex items-center justify-center'
                      )}
                    >
                      <Icon
                        size={20}
                        className="text-[#3D1F5E]"
                      />
                    </div>
                    <span
                      className={cn(
                        'font-display text-base font-light',
                        'text-[#3D1F5E]'
                      )}
                    >
                      {type.label}
                    </span>
                    <span className="font-body text-xs text-[#9B8EA0] text-center">
                      {type.desc}
                    </span>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerContainer>

          {/* Main CTA */}
          <AnimatedSection direction="up" delay={0.4}>
            <div className="flex flex-col items-center gap-4">
              <WhatsAppButton
                url={whatsappURL}
                size="lg"
              >
                Send Us a Photo on WhatsApp
              </WhatsAppButton>
              <p className="font-body text-xs text-[#9B8EA0]">
                Available daily · We respond promptly
              </p>
            </div>
          </AnimatedSection>

          {/* Bottom Quote */}
          <AnimatedSection direction="up" delay={0.5}>
            <blockquote
              className={cn(
                'font-display italic text-2xl md:text-3xl font-light',
                'text-[#3D1F5E]',
                'max-w-2xl'
              )}
            >
              &ldquo;If you can dream it, we will help you find it.&rdquo;
            </blockquote>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}