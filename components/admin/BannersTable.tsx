'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { deleteBanner } from '@/lib/actions/banners'
import { cn } from '@/lib/utils/cn'
import type { Banner } from '@/types'

interface BannersTableProps {
  banners: Banner[]
}

export default function BannersTable({ banners }: BannersTableProps) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this banner? This cannot be undone.')) return
    setDeletingId(id)
    try {
      const result = await deleteBanner(id)
      if (result.success) {
        toast.success('Banner deleted')
        router.refresh()
      } else {
        toast.error(result.error || 'Failed to delete')
      }
    } catch {
      toast.error('An error occurred')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="flex flex-col gap-8">

      <div className="flex items-center justify-between">
        <p className="font-body text-sm text-[#9B8EA0]">
          {banners.length} banner{banners.length !== 1 ? 's' : ''} configured
        </p>
        <Link
          href="/admin/banners/new"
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
          Add Banner
        </Link>
      </div>

      {/* Empty State */}
      {banners.length === 0 && (
        <div className={cn(
          'bg-[#FFFDF9] rounded-card p-8',
          'border border-[#E8D5C4]',
          'flex flex-col items-center justify-center',
          'text-center gap-3 py-16'
        )}>
          <span className="editorial-label text-[#9B8EA0]">
            ✦ No Banners Yet ✦
          </span>
          <p className="font-body text-sm text-[#9B8EA0]">
            Add your first hero banner above.
          </p>
        </div>
      )}

      {/* Banners List */}
      {banners.length > 0 && (
        <div className="flex flex-col gap-4">
          <h3 className="font-display font-light text-lg text-[#3D1F5E]">
            Current Banners
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {banners.map((banner) => (
              <div
                key={banner.id}
                className={cn(
                  'bg-[#FFFDF9] rounded-card p-4',
                  'border border-[#E8D5C4]',
                  'flex items-center gap-4'
                )}
              >
                {banner.image_url && (
                  <div className="w-20 h-14 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={banner.image_url}
                      alt="Banner"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm text-[#3D1F5E] truncate">
                    {banner.title || 'Hero Banner'}
                  </p>
                  {banner.subtitle && (
                    <p className="font-body text-xs text-[#9B8EA0] truncate mt-0.5">
                      {banner.subtitle}
                    </p>
                  )}
                  <span className={cn(
                    'inline-block mt-1',
                    'font-body text-xs px-2 py-0.5 rounded-full',
                    banner.is_active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-[#E8D5C4] text-[#9B8EA0]'
                  )}>
                    {banner.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    href={`/admin/banners/${banner.id}`}
                    className={cn(
                      'p-2 rounded-btn',
                      'text-[#3D1F5E] hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
                      'transition-all duration-200'
                    )}
                  >
                    <Pencil size={14} />
                  </Link>
                  <button
                    onClick={() => handleDelete(banner.id)}
                    disabled={deletingId === banner.id}
                    className={cn(
                      'p-2 rounded-btn',
                      'text-red-400 hover:bg-red-50',
                      'transition-all duration-200',
                      'disabled:opacity-50'
                    )}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}