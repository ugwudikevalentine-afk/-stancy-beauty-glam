import Link from 'next/link'
import SectionHeader from '@/components/ui/SectionHeader'
import JournalCard from '@/components/ui/JournalCard'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import GhostButton from '@/components/ui/GhostButton'
import { cn } from '@/lib/utils/cn'
import type { JournalPost } from '@/types'

interface AuraJournalSectionProps {
  posts: JournalPost[]
}

export default function AuraJournalSection({
  posts,
}: AuraJournalSectionProps) {
  // Split posts into layout groups
  const heroPost = posts[0] || null
  const gridPosts = posts.slice(1, 4)
  const splitPosts = posts.slice(4, 6)

  const isEmpty = posts.length === 0

  return (
    <section
      id="journal"
      className={cn('bg-[#3D1F5E]', 'py-20 md:py-32')}
    >
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          label="Style · Scent · Life"
          title="The Aura Journal"
          subtitle="Curated stories, styling inspiration, and brand moments — for you."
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
              Journal posts coming soon. Check back for styling
              tips, scent stories, and more.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-8">

            {/* ROW 1 — Hero Post */}
            {heroPost && (
              <AnimatedSection direction="up" delay={0}>
                <Link href={`/journal/${heroPost.slug}`}>
                  <JournalCard
                    post={heroPost}
                    variant="hero"
                  />
                </Link>
              </AnimatedSection>
            )}

            {/* ROW 2 — Three Column Grid */}
            {gridPosts.length > 0 && (
              <StaggerContainer
                className={cn(
                  'grid gap-6',
                  'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
                )}
                staggerDelay={0.1}
              >
                {gridPosts.map((post) => (
                  <StaggerItem key={post.id}>
                    <Link href={`/journal/${post.slug}`}>
                      <JournalCard
                        post={post}
                        variant="grid"
                      />
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            {/* ROW 3 — Two Column Split */}
            {splitPosts.length > 0 && (
              <StaggerContainer
                className={cn(
                  'grid gap-6',
                  'grid-cols-1 md:grid-cols-2'
                )}
                staggerDelay={0.15}
              >
                {splitPosts.map((post) => (
                  <StaggerItem key={post.id}>
                    <Link href={`/journal/${post.slug}`}>
                      <JournalCard
                        post={post}
                        variant="split"
                      />
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </div>
        )}

        {/* CTA */}
        {!isEmpty && (
          <AnimatedSection
            direction="up"
            delay={0.3}
            className="flex justify-center mt-12"
          >
            <GhostButton
              href="/journal"
              showArrow
              theme="dark"
            >
              Explore All Journal Posts
            </GhostButton>
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}