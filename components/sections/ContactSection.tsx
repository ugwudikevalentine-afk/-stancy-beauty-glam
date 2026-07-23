import { MessageCircle, Mail, Phone } from 'lucide-react'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import {
  getGeneralWhatsAppURL,
  buildWhatsAppURL,
} from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'

const contactOptions = [
  {
    icon: MessageCircle,
    title: 'WhatsApp — Primary',
    value: '+234 808 989 7348',
    href: getGeneralWhatsAppURL(),
    color: 'bg-[#25D366]',
    isExternal: true,
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp — Secondary',
    value: '+234 905 457 3906',
    href: buildWhatsAppURL(
      'Hi STANCY! I just visited your website.',
      '2349054573906'
    ),
    color: 'bg-[#25D366]',
    isExternal: true,
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '09054573906',
    href: 'tel:09054573906',
    color: 'bg-[#3D1F5E]',
    isExternal: false,
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'Okeaguconstance89@gmail.com',
    href: 'mailto:Okeaguconstance89@gmail.com',
    color: 'bg-[#C9A84C]',
    isExternal: false,
  },
]

export default function ContactSection() {
  const primaryWhatsApp = getGeneralWhatsAppURL()

  return (
    <section
      id="contact"
      className={cn('bg-[#3D1F5E]', 'py-20 md:py-32')}
    >
      <div className="container">
        <div
          className={cn(
            'max-w-3xl mx-auto',
            'flex flex-col items-center text-center gap-12'
          )}
        >
          {/* Header */}
          <AnimatedSection direction="up" delay={0}>
            <div className="flex flex-col items-center gap-4">
              <span className="editorial-label text-[#C9A84C]">
                ✦ Get In Touch ✦
              </span>
              <h2
                className={cn(
                  'font-display font-light',
                  'text-4xl md:text-6xl',
                  'text-[#FAF6F1] leading-tight'
                )}
              >
                Let's Talk
              </h2>
              <div className="gold-divider w-24" />
              <p
                className={cn(
                  'font-body text-base',
                  'text-[#9B8EA0] leading-relaxed',
                  'max-w-lg'
                )}
              >
                Whether you want to place an order, ask about a
                product, or simply say hello — we are here for you.
                Always.
              </p>
            </div>
          </AnimatedSection>

          {/* Primary WhatsApp CTA */}
          <AnimatedSection direction="up" delay={0.2}>
            <WhatsAppButton
              url={primaryWhatsApp}
              size="lg"
            >
              Start a Conversation
            </WhatsAppButton>
          </AnimatedSection>

          {/* Contact Options */}
          <StaggerContainer
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
            staggerDelay={0.1}
          >
            {contactOptions.map((option) => {
              const Icon = option.icon

              return (
                <StaggerItem key={option.title}>
                  <a
                    href={option.href}
                    target={option.isExternal ? '_blank' : undefined}
                    rel={
                      option.isExternal
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className={cn(
                      'flex items-center gap-4',
                      'p-5 rounded-card',
                      'bg-[#FAF6F1]/5',
                      'border border-[#FAF6F1]/10',
                      'hover:border-[#C9A84C]/50',
                      'hover:bg-[#FAF6F1]/10',
                      'transition-all duration-300',
                      'group text-left'
                    )}
                  >
                    <div
                      className={cn(
                        'w-12 h-12 rounded-full flex-shrink-0',
                        option.color,
                        'flex items-center justify-center',
                        'transition-transform duration-300',
                        'group-hover:scale-110'
                      )}
                    >
                      <Icon size={18} className="text-white" />
                    </div>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="editorial-label text-[#9B8EA0]">
                        {option.title}
                      </span>
                      <span
                        className={cn(
                          'font-body text-sm',
                          'text-[#FAF6F1] truncate',
                          'group-hover:text-[#C9A84C]',
                          'transition-colors duration-300'
                        )}
                      >
                        {option.value}
                      </span>
                    </div>
                  </a>
                </StaggerItem>
              )
            })}
          </StaggerContainer>

          {/* Bottom Note */}
          <AnimatedSection direction="up" delay={0.4}>
            <p className="font-body text-xs text-[#9B8EA0]">
              Available daily · Closed Sundays · We respond promptly ✦
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}