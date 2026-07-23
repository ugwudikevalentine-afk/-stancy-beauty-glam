'use client'

import { useEffect, useState } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'
import ProductCard from '@/components/ui/ProductCard'
import ProductModal from '@/components/ui/ProductModal'
import { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { useProductModal } from '@/hooks/useProductModal'
import { cn } from '@/lib/utils/cn'
import type { Product } from '@/types'

export default function WomensCollectionPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const { isOpen, selectedProduct, openModal, close } = useProductModal()

  useEffect(() => {
    fetch('/api/products?category=womens')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data || [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="bg-[#F2E8E1] min-h-screen pt-20">
      <div className="container py-20 md:py-32">
        <SectionHeader
          label="For Her"
          title="Women's Collection"
          subtitle="Elegance, beauty, and fashion crafted for the modern woman."
          align="center"
          theme="light"
        />

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <span className="editorial-label text-[#9B8EA0]">
              Loading...
            </span>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <span className="editorial-label text-[#9B8EA0]">
              ✦ Coming Soon ✦
            </span>
          </div>
        ) : (
          <StaggerContainer
            className={cn(
              'grid gap-6',
              'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
            )}
            staggerDelay={0.08}
          >
            {products.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard
                  product={product}
                  onView={openModal}
                />
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        isOpen={isOpen}
        onClose={close}
      />
    </div>
  )
}