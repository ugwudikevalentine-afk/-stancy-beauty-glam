import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import AdminLayout from '@/components/admin/AdminLayout'
import { validateSession } from '@/lib/actions/auth'
import { getAllProductsAdmin } from '@/lib/actions/products'
import { cn } from '@/lib/utils/cn'

export default async function AdminFeaturedPage() {
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  const products = await getAllProductsAdmin()
  const featured = products.filter((p) => p.is_featured)

  const collectionGroups = {
    featured: featured.filter((p) => p.collection_type === 'featured'),
    trending: featured.filter((p) => p.collection_type === 'trending'),
    'new-arrival': featured.filter(
      (p) => p.collection_type === 'new-arrival'
    ),
    'staff-pick': featured.filter(
      (p) => p.collection_type === 'staff-pick'
    ),
  }

  const collectionLabels: Record<string, string> = {
    featured: 'Best Sellers',
    trending: 'Trending',
    'new-arrival': 'New Arrivals',
    'staff-pick': 'Staff Picks',
  }

  return (
    <AdminLayout title="Featured Collections">
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <p className="font-body text-sm text-[#9B8EA0]">
            {featured.length} featured products across all collections
          </p>
          <Link
            href="/admin/products/new"
            className={cn(
              'flex items-center gap-2',
              'bg-[#3D1F5E] text-[#FAF6F1]',
              'px-5 py-2.5 rounded-btn',
              'font-body text-sm',
              'hover:bg-[#C9A84C] hover:text-[#3D1F5E]',
              'transition-all duration-200'
            )}
          >
            <Plus size={16} />
            Add Featured Product
          </Link>
        </div>

        {/* Collection Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(collectionGroups).map(([key, items]) => (
            <div
              key={key}
              className={cn(
                'bg-[#FFFDF9] rounded-card p-6',
                'border border-[#E8D5C4]',
                'flex flex-col gap-4'
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display font-light text-lg text-[#3D1F5E]">
                  {collectionLabels[key]}
                </h3>
                <span
                  className={cn(
                    'font-body text-xs px-2 py-1 rounded-full',
                    'bg-[#3D1F5E] text-[#FAF6F1]'
                  )}
                >
                  {items.length}
                </span>
              </div>
              <div className="gold-divider" />

              {items.length === 0 ? (
                <p className="font-body text-sm text-[#9B8EA0] text-center py-4">
                  No products in this collection yet.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {items.slice(0, 4).map((product) => (
                    <Link
                      key={product.id}
                      href={`/admin/products/${product.id}`}
                      className={cn(
                        'flex items-center gap-3',
                        'px-3 py-2 rounded-btn',
                        'hover:bg-[#FAF6F1]',
                        'transition-all duration-200'
                      )}
                    >
                      <div className="w-8 h-8 rounded-md overflow-hidden bg-[#E8D5C4] flex-shrink-0">
                        {product.images?.[0] && (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <span className="font-body text-sm text-[#3D1F5E] truncate">
                        {product.name}
                      </span>
                      <span className="font-body text-xs text-[#9B8EA0] ml-auto flex-shrink-0">
                        ₦{product.price.toLocaleString()}
                      </span>
                    </Link>
                  ))}
                  {items.length > 4 && (
                    <p className="font-body text-xs text-[#9B8EA0] text-center pt-2">
                      +{items.length - 4} more
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div
          className={cn(
            'bg-[#FAF6F1] rounded-card p-6',
            'border border-[#C9A84C]/30'
          )}
        >
          <h4 className="font-display font-light text-base text-[#3D1F5E] mb-2">
            How to manage featured collections
          </h4>
          <div className="gold-divider w-24 mb-4" />
          <ul className="flex flex-col gap-2">
            {[
              'Go to Products → Edit any product',
              'Enable "Featured Product" toggle',
              'Select a Collection Type (Best Sellers, Trending, etc.)',
              'The product will appear in that collection on the homepage',
            ].map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-2 font-body text-sm text-[#9B8EA0]"
              >
                <span className="text-[#C9A84C] font-medium">
                  {i + 1}.
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AdminLayout>
  )
}