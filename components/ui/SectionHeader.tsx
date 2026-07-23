import AnimatedSection from '@/components/ui/AnimatedSection'
import { cn } from '@/lib/utils/cn'
import type { SectionHeaderProps } from '@/types'

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}: SectionHeaderProps) {
  const alignStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }

  const titleColor =
    theme === 'dark' ? 'text-[#FAF6F1]' : 'text-[#3D1F5E]'

  const subtitleColor =
    theme === 'dark' ? 'text-[#9B8EA0]' : 'text-[#9B8EA0]'

  return (
    <div
      className={cn(
        'flex flex-col gap-4 mb-12 md:mb-16',
        alignStyles[align]
      )}
    >
      {/* Editorial Label */}
      {label && (
        <AnimatedSection delay={0} direction="up">
          <span className="editorial-label">
            ✦ {label} ✦
          </span>
        </AnimatedSection>
      )}

      {/* Main Title */}
      <AnimatedSection delay={0.1} direction="up">
        <h2
          className={cn(
            'font-display font-light',
            'text-4xl md:text-5xl lg:text-6xl',
            'leading-tight tracking-wide',
            titleColor
          )}
        >
          {title}
        </h2>
      </AnimatedSection>

      {/* Gold Divider */}
      <AnimatedSection delay={0.2} direction="none">
        <div
          className={cn(
            'gold-divider',
            align === 'center' && 'w-24 mx-auto',
            align === 'left' && 'w-24',
            align === 'right' && 'w-24 ml-auto'
          )}
          style={{ height: '1px' }}
        />
      </AnimatedSection>

      {/* Subtitle */}
      {subtitle && (
        <AnimatedSection delay={0.3} direction="up">
          <p
            className={cn(
              'font-body text-base md:text-lg',
              'max-w-2xl leading-relaxed',
              align === 'center' && 'mx-auto',
              subtitleColor
            )}
          >
            {subtitle}
          </p>
        </AnimatedSection>
      )}
    </div>
  )
}