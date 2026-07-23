import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import AnimatedSection from '@/components/ui/AnimatedSection'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import GhostButton from '@/components/ui/GhostButton'
import { getJournalPostBySlug } from '@/lib/actions/journal'
import { getGeneralWhatsAppURL } from '@/lib/utils/whatsapp'
import { cn } from '@/lib/utils/cn'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const post = await getJournalPostBySlug(params.slug)
  if (!post) return { title: 'Post Not Found' }

  return {
    title: post.title,
    description: post.excerpt || '',
  }
}

export const revalidate = 300

export default async function JournalPostPage({ params }: Props) {
  const post = await getJournalPostBySlug(params.slug)

  if (!post) notFound()

  const whatsappURL = getGeneralWhatsAppURL()

  const categoryLabels: Record<string, string> = {
    styling: 'Styling',
    'scent-stories': 'Scent Stories',
    'new-arrivals': 'New Arrivals',
    'behind-brand': 'Behind The Brand',
    seasonal: 'Seasonal',
    'gift-guide': 'Gift Guide',
    customer: 'Customer Feature',
  }

  return (
    <div className="bg-[#FAF6F1] pt-20">
      {/* Hero Image */}
      {post.cover_image && (
        <div className="relative w-full h-[50vh] md:h-[60vh]">
          <Image
            src={post.cover_image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div
            className={cn(
              'absolute inset-0',
              'bg-gradient-to-b',
              'from-transparent to-[#FAF6F1]'
            )}
          />
        </div>
      )}

      {/* Content */}
      <div className="container max-w-3xl py-12 md:py-20">
        <AnimatedSection direction="up" delay={0}>
          <div className="flex flex-col gap-6">
            {/* Category */}
            {post.category && (
              <span className="editorial-label text-[#C9A84C]">
                ✦ {categoryLabels[post.category] || post.category} ✦
              </span>
            )}

            {/* Title */}
            <h1
              className={cn(
                'font-display font-light',
                'text-3xl md:text-5xl',
                'text-[#3D1F5E] leading-tight'
              )}
            >
              {post.title}
            </h1>

            <div className="gold-divider w-24" />

            {/* Excerpt */}
            {post.excerpt && (
              <p
                className={cn(
                  'font-body text-lg',
                  'text-[#9B8EA0] leading-relaxed',
                  'italic'
                )}
              >
                {post.excerpt}
              </p>
            )}

            {/* Content */}
            {post.content && (
              <div
                className={cn(
                  'font-body text-base',
                  'text-[#2C2C2C] leading-relaxed',
                  'space-y-4'
                )}
              >
                {post.content.split('\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            )}

            {/* CTA */}
            <div
              className={cn(
                'flex flex-col sm:flex-row gap-4',
                'mt-8 pt-8 border-t border-[#E8D5C4]'
              )}
            >
              <WhatsAppButton url={whatsappURL}>
                Shop Featured Products
              </WhatsAppButton>
              <GhostButton href="/journal" showArrow={false}>
                ← Back to Journal
              </GhostButton>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  )
}