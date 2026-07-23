import Link from 'next/link'
import type { Metadata } from 'next'
import SectionHeader from '@/components/ui/SectionHeader'
import JournalCard from '@/components/ui/JournalCard'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { getJournalPosts } from '@/lib/actions/journal'
import { cn } from '@/lib/utils/cn'

export const metadata: Metadata = {
  title: 'The Aura Journal',
  description:
    'Style, scent, and lifestyle — curated stories from STANCY.',
}

export const revalidate = 300

export default async function JournalPage() {
  const posts = await getJournalPosts()

  return (
    <div className="bg-[#3D1F5E] min-h-screen pt-20">
      <div className="container py-20 md:py-32">
        {/* Header */}
        <SectionHeader
          label="Style · Scent · Life"
          title="The Aura Journal"
          subtitle="All our stories, styling tips, and brand moments — in one place."
          align="center"
          theme="dark"
        />

        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <span className="editorial-label text-[#C9A84C]">
              ✦ Coming Soon ✦
            </span>
            <p className="font-body text-sm text-[#9B8EA0]">
              Journal posts coming soon.
            </p>
          </div>
        ) : (
          <StaggerContainer
            className={cn(
              'grid gap-6',
              'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            )}
            staggerDelay={0.08}
          >
            {posts.map((post) => (
              <StaggerItem key={post.id}>
                <Link href={`/journal/${post.slug}`}>
                  <JournalCard post={post} variant="grid" />
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </div>
  )
}