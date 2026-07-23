import { redirect } from 'next/navigation'
import Link from 'next/link'
import {
  ShoppingBag,
  BookOpen,
  Star,
  Image,
  Plus,
  ArrowRight,
} from 'lucide-react'
import AdminLayout from '@/components/admin/AdminLayout'
import { validateSession } from '@/lib/actions/auth'
import { getAllProductsAdmin } from '@/lib/actions/products'
import { getAllJournalPostsAdmin } from '@/lib/actions/journal'
import { getAllStoriesAdmin } from '@/lib/actions/stories'
import { getAllBannersAdmin } from '@/lib/actions/banners'
import { cn } from '@/lib/utils/cn'

export default async function AdminDashboardPage() {
  // Validate session
  const isValid = await validateSession()
  if (!isValid) redirect('/admin/login')

  // Fetch stats in parallel
  const [products, journalPosts, stories, banners] =
    await Promise.all([
      getAllProductsAdmin(),
      getAllJournalPostsAdmin(),
      getAllStoriesAdmin(),
      getAllBannersAdmin(),
    ])

  const stats = [
    {
      label: 'Total Products',
      value: products.length,
      icon: ShoppingBag,
      href: '/admin/products',
      color: 'bg-[#3D1F5E]',
    },
    {
      label: 'Journal Posts',
      value: journalPosts.length,
      icon: BookOpen,
      href: '/admin/journal',
      color: 'bg-[#9B8EA0]',
    },
    {
      label: 'Customer Stories',
      value: stories.length,
      icon: Star,
      href: '/admin/stories',
      color: 'bg-[#C9A84C]',
    },
    {
      label: 'Active Banners',
      value: banners.filter((b) => b.is_active).length,
      icon: Image,
      href: '/admin/banners',
      color: 'bg-[#E8D5C4]',
    },
  ]

  const quickActions = [
    {
      label: 'Add New Product',
      href: '/admin/products/new',
      icon: Plus,
    },
    {
      label: 'Add Journal Post',
      href: '/admin/journal/new',
      icon: Plus,
    },
    {
      label: 'Add Customer Story',
      href: '/admin/stories',
      icon: Plus,
    },
  ]

  // Recent products (last 5)
  const recentProducts = products.slice(0, 5)

  return (
    <AdminLayout title="Dashboard">
      <div className="flex flex-col gap-8">

        {/* Welcome */}
        <div>
          <h2
            className={cn(
              'font-display font-light text-2xl',
              'text-[#3D1F5E]'
            )}
          >
            Welcome back ✦
          </h2>
          <p className="font-body text-sm text-[#9B8EA0] mt-1">
            Here's what's happening with STANCY today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <Link
                key={stat.label}
                href={stat.href}
                className={cn(
                  'group flex flex-col gap-4',
                  'bg-[#FFFDF9] rounded-card p-6',
                  'border border-[#E8D5C4]',
                  'hover:border-[#C9A84C]',
                  'hover:shadow-stancySm',
                  'transition-all duration-300'
                )}
              >
                <div
                  className={cn(
                    'w-12 h-12 rounded-full',
                    stat.color,
                    'flex items-center justify-center'
                  )}
                >
                  <Icon
                    size={20}
                    className={cn(
                      stat.color === 'bg-[#E8D5C4]'
                        ? 'text-[#3D1F5E]'
                        : 'text-[#FAF6F1]'
                    )}
                  />
                </div>
                <div>
                  <p
                    className={cn(
                      'font-display text-3xl font-light',
                      'text-[#3D1F5E]'
                    )}
                  >
                    {stat.value}
                  </p>
                  <p className="font-body text-xs text-[#9B8EA0] mt-1">
                    {stat.label}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Quick Actions + Recent Products */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Quick Actions */}
          <div
            className={cn(
              'bg-[#FFFDF9] rounded-card p-6',
              'border border-[#E8D5C4]',
              'flex flex-col gap-4'
            )}
          >
            <h3
              className={cn(
                'font-display font-light text-lg',
                'text-[#3D1F5E]'
              )}
            >
              Quick Actions
            </h3>
            <div className="gold-divider" />
            <div className="flex flex-col gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.label}
                    href={action.href}
                    className={cn(
                      'flex items-center gap-3',
                      'px-4 py-3 rounded-btn',
                      'border border-[#E8D5C4]',
                      'hover:border-[#C9A84C]',
                      'hover:bg-[#FAF6F1]',
                      'transition-all duration-200',
                      'group'
                    )}
                  >
                    <div
                      className={cn(
                        'w-8 h-8 rounded-full bg-[#3D1F5E]',
                        'flex items-center justify-center',
                        'flex-shrink-0'
                      )}
                    >
                      <Icon size={14} className="text-[#C9A84C]" />
                    </div>
                    <span className="font-body text-sm text-[#3D1F5E]">
                      {action.label}
                    </span>
                    <ArrowRight
                      size={14}
                      className={cn(
                        'ml-auto text-[#9B8EA0]',
                        'group-hover:text-[#C9A84C]',
                        'transition-colors duration-200'
                      )}
                    />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Recent Products */}
          <div
            className={cn(
              'lg:col-span-2',
              'bg-[#FFFDF9] rounded-card p-6',
              'border border-[#E8D5C4]',
              'flex flex-col gap-4'
            )}
          >
            <div className="flex items-center justify-between">
              <h3
                className={cn(
                  'font-display font-light text-lg',
                  'text-[#3D1F5E]'
                )}
              >
                Recent Products
              </h3>
              <Link
                href="/admin/products"
                className="font-body text-xs text-[#C9A84C] hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="gold-divider" />

            {recentProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 gap-2">
                <span className="editorial-label text-[#9B8EA0]">
                  No products yet
                </span>
                <Link
                  href="/admin/products/new"
                  className="font-body text-sm text-[#C9A84C] hover:underline"
                >
                  Add your first product
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {recentProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/admin/products/${product.id}`}
                    className={cn(
                      'flex items-center gap-4',
                      'px-4 py-3 rounded-btn',
                      'hover:bg-[#FAF6F1]',
                      'transition-all duration-200',
                      'group'
                    )}
                  >
                    {/* Image */}
                    <div
                      className={cn(
                        'w-10 h-10 rounded-lg flex-shrink-0',
                        'bg-[#E8D5C4] overflow-hidden'
                      )}
                    >
                      {product.images?.[0] && (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm text-[#3D1F5E] truncate">
                        {product.name}
                      </p>
                      <p className="font-body text-xs text-[#9B8EA0]">
                        {product.category} · ₦{product.price.toLocaleString()}
                      </p>
                    </div>

                    {/* Status */}
                    <span
                      className={cn(
                        'font-body text-xs px-2 py-1 rounded-full flex-shrink-0',
                        product.availability === 'available'
                          ? 'bg-green-100 text-green-700'
                          : product.availability === 'sold-out'
                          ? 'bg-red-100 text-red-600'
                          : 'bg-yellow-100 text-yellow-700'
                      )}
                    >
                      {product.availability}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}