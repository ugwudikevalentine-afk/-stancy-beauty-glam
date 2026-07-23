'use client'

import { motion } from 'framer-motion'
import ProductCard from '@/components/ui/ProductCard'
import ProductModal from '@/components/ui/ProductModal'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useProductModal } from '@/hooks/useProductModal'
import type { Product } from '@/types'

interface CollectionProductsProps {
  products: Product[]
}

export default function CollectionProducts({
  products,
}: CollectionProductsProps) {
  const { isOpen, selectedProduct, openModal, close } = useProductModal()

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
        {products.map((product, index) => (
          <AnimatedSection key={product.id} delay={index * 0.05}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <ProductCard
                product={product}
                onView={openModal}
              />
            </motion.div>
          </AnimatedSection>
        ))}
      </div>

      <ProductModal
        product={selectedProduct}
        isOpen={isOpen}
        onClose={close}
      />
    </>
  )
}