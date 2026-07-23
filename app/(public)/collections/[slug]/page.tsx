import { notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import WhatsAppFAB from '@/components/layout/WhatsAppFAB'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionHeader from '@/components/ui/SectionHeader'
import CollectionProducts from '@/components/sections/CollectionProducts'
import type { Product } from '@/types'

// Collection metadata map
const COLLECTION_META: Record<string, {
  title: string
  description: string
  emoji: string
}> = {
  fragrance: {
    title: 'Fragrances',
    description: 'Arabian perfumes, designer scents and diffusers curated for every mood.',
    emoji: '🌸',
  },
  skincare: {
    title: 'Skincare',
    description: 'Premium skincare essentials to nourish, glow and protect.',
    emoji: '✨',
  },
  'gift-set': {
    title: 'Gift Sets',
    description: 'Beautifully curated gift sets for every occasion.',
    emoji: '🎁',
  },
  diffuser: {
    title: 'Diffusers',
    description: 'Transform your space with luxury home fragrance.',
    emoji: '🕯️',
  },
  accessories: {
    title: 'Accessories',
    description: 'The finishing touches that complete every look.',
    emoji: '💎',
  },
  beauty: {
    title: 'Beauty',
    description: 'Premium beauty essentials for your everyday routine.',
    emoji: '💄',
  },
  mens: {
    title: "Men's Collection",
    description: 'Sharp, confident and curated for him.',
    emoji: '👔',
  },
  womens: {
    title: "Women's Collection",
    description: 'Elegant, feminine and curated for her.',
    emoji: '👗',
  },
}

interface PageProps {
  params: Promise<{ slug: string }>
}

async function getProductsByCollection(slug: string): Promise<Product[]> {
  try {
    const supabase = await createServerSupabaseClient()
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('category', slug)
      .eq('is_active', true)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching collection products:', error)
      return []
    }

    return (data as Product[]) || []
  } catch (err) {
    console.error('Unexpected error:', err)
    return []
  }
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const meta = COLLECTION_META[slug]

  if (!meta) {
    return {
      title: "Collection | STANCY's Beauty Glam",
    }
  }

  return {
    title: `${meta.title} | STANCY's Beauty Glam`,
    description: meta.description,
  }
}

export default async function CollectionSlugPage({
  params,
}: PageProps) {
  const { slug } = await params
  const meta = COLLECTION_META[slug]

  // If slug is unknown — show 404
  if (!meta) {
    return notFound()
  }

  const products = await getProductsByCollection(slug)

  return (
    <main className="min-h-screen bg-[#FAF6F1]">
      <Navigation />

      {/* Collection Hero */}
      <section className="pt-32 pb-16 px-6 text-center bg-gradient-to-b from-[#F5F0E8] to-[#FAF6F1]">
        <AnimatedSection>
          <span className="text-5xl mb-6 block">{meta.emoji}</span>
          <p className="text-sm tracking-[0.3em] uppercase text-[#9B8EA0] mb-4 font-light font-body">
            STANCY Collection
          </p>
          <h1 className="font-display font-light text-5xl md:text-7xl text-[#2C2C2C] mb-6">
            {meta.title}
          </h1>
          <p className="font-body text-[#6B6B6B] text-lg max-w-xl mx-auto leading-relaxed">
            {meta.description}
          </p>
          <div className="mt-8 w-16 h-px bg-[#C9A84C] mx-auto" />
        </AnimatedSection>
      </section>

      {/* Products */}
      <section className="px-6 md:px-12 lg:px-24 pb-24">
        {products.length === 0 ? (
          <AnimatedSection>
            <div className="text-center py-24">
              <p className="text-4xl mb-6">🛍️</p>
              <h2 className="font-display font-light text-3xl text-[#2C2C2C] mb-4">
                Coming Soon
              </h2>
              <p className="font-body text-[#6B6B6B] text-lg max-w-md mx-auto mb-8">
                We&apos;re curating something special for this collection.
                Check back soon or chat with us on WhatsApp.
              </p>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_PRIMARY}?text=Hi STANCY! I'm looking for ${meta.title}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-body font-medium hover:bg-[#20BA5A] transition-colors"
              >
                Ask on WhatsApp
              </a>
            </div>
          </AnimatedSection>
        ) : (
          <>
            <AnimatedSection>
              <SectionHeader
                label="Browse"
                title={meta.title}
                subtitle={`${products.length} ${products.length === 1 ? 'item' : 'items'} available`}
              />
            </AnimatedSection>
            <CollectionProducts products={products} />
          </>
        )}
      </section>

      <WhatsAppFAB />
      <Footer />
    </main>
  )
}