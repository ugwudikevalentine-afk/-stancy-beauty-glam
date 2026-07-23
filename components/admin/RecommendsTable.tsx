'use client'

import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { deleteRecommend } from '@/lib/actions/recommends'
import { cn } from '@/lib/utils/cn'
import type { Recommend } from '@/types'

interface RecommendsTableProps {
  recommends: Recommend[]
}

export default function RecommendsTable({ recommends }: RecommendsTableProps) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this recommendation? This cannot be undone.')) return
    setDeletingId(id)
    try {
      const result = await deleteRecommend(id)
      if (result.success) {
        toast.success('Recommendation deleted')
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

      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="font-body text-sm text-[#9B8EA0]">
          {recommends.length} recommendations
        </p>
        <Link
          href="/admin/recommends/new"
          className={cn(
            'bg-[#3D1F5E] text-[#FAF6F1]',
            'px-5 py-2.5 rounded-btn',
            'font-body text-sm',
            'hover:bg-[#C9A84C] hover:text-[#3D1F5E]',
            'transition-all duration-200'
          )}
        >
          + Add Recommendation
        </Link>
      </div>

      {/* Empty State */}
      {recommends.length === 0 && (
        <div className={cn(
          'bg-[#FFFDF9] rounded-card p-8',
          'border border-[#E8D5C4]',
          'flex flex-col items-center justify-center',
          'text-center gap-3 py-16'
        )}>
          <span className="editorial-label text-[#9B8EA0]">
            ✦ No Recommendations Yet ✦
          </span>
          <p className="font-body text-sm text-[#9B8EA0]">
            Add your first product combination.
          </p>
        </div>
      )}

      {/* Existing Recommends */}
      {recommends.length > 0 && (
        <div className="flex flex-col gap-4">
          <h3 className="font-display font-light text-lg text-[#3D1F5E]">
            Current Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommends.map((rec) => (
              <div
                key={rec.id}
                className={cn(
                  'bg-[#FFFDF9] rounded-card p-4',
                  'border border-[#E8D5C4]',
                  'flex items-start gap-4'
                )}
              >
                {rec.cover_image && (
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={rec.cover_image}
                      alt={rec.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-display text-lg font-light text-[#3D1F5E]">
                    {rec.title}
                  </p>
                  {rec.description && (
                    <p className="font-body text-xs text-[#9B8EA0] mt-1 line-clamp-2">
                      {rec.description}
                    </p>
                  )}
                  <span className={cn(
                    'inline-block mt-2',
                    'font-body text-xs px-2 py-0.5 rounded-full',
                    rec.is_active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-[#E8D5C4] text-[#9B8EA0]'
                  )}>
                    {rec.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    href={`/admin/recommends/${rec.id}`}
                    className={cn(
                      'p-2 rounded-btn',
                      'text-[#3D1F5E] hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
                      'transition-all duration-200'
                    )}
                  >
                    <Pencil size={14} />
                  </Link>
                  <button
                    onClick={() => handleDelete(rec.id)}
                    disabled={deletingId === rec.id}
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