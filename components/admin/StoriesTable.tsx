'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { deleteStory } from '@/lib/actions/stories'
import { cn } from '@/lib/utils/cn'
import type { Story } from '@/types'

interface StoriesTableProps {
  stories: Story[]
}

export default function StoriesTable({ stories }: StoriesTableProps) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this story? This cannot be undone.')) return
    setDeletingId(id)
    try {
      const result = await deleteStory(id)
      if (result.success) {
        toast.success('Story deleted')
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
    <div className="flex flex-col gap-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="font-body text-sm text-[#9B8EA0]">
          {stories.length} total stories
        </p>
        <Link
          href="/admin/stories/new"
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
          Add Story
        </Link>
      </div>

      {/* Empty State */}
      {stories.length === 0 && (
        <div className={cn(
          'bg-[#FFFDF9] rounded-card p-8',
          'border border-[#E8D5C4]',
          'flex flex-col items-center justify-center',
          'text-center gap-3 py-16'
        )}>
          <span className="editorial-label text-[#9B8EA0]">
            ✦ No Stories Yet ✦
          </span>
          <p className="font-body text-sm text-[#9B8EA0]">
            Add customer stories using the button above.
          </p>
        </div>
      )}

      {/* Stories List */}
      {stories.length > 0 && (
        <div className="flex flex-col gap-4">
          {stories.map((story) => (
            <div
              key={story.id}
              className={cn(
                'bg-[#FFFDF9] rounded-card p-4',
                'border border-[#E8D5C4]',
                'flex items-center gap-4'
              )}
            >
              {/* Photo */}
              <div className="w-14 h-14 rounded-full overflow-hidden bg-[#E8D5C4] flex-shrink-0">
                {story.image_url ? (
                  <img
                    src={story.image_url}
                    alt={story.customer_name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-display text-xl text-[#9B8EA0]">
                      {story.customer_name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-body text-sm font-medium text-[#3D1F5E]">
                  {story.customer_name}
                </p>
                {story.product_name && (
                  <p className="font-body text-xs text-[#C9A84C]">
                    {story.product_name}
                  </p>
                )}
                <p className="font-body text-xs text-[#9B8EA0] mt-1 line-clamp-1">
                  {story.review_text}
                </p>
              </div>

              {/* Rating */}
              <div className="flex-shrink-0">
                <span className="font-body text-xs text-[#C9A84C]">
                  {'★'.repeat(story.rating)}
                </span>
              </div>

              {/* Status */}
              <span className={cn(
                'font-body text-xs px-2 py-1 rounded-full flex-shrink-0',
                story.is_active
                  ? 'bg-green-100 text-green-700'
                  : 'bg-[#E8D5C4] text-[#9B8EA0]'
              )}>
                {story.is_active ? 'Active' : 'Inactive'}
              </span>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Link
                  href={`/admin/stories/${story.id}`}
                  className={cn(
                    'p-2 rounded-btn',
                    'text-[#3D1F5E] hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
                    'transition-all duration-200'
                  )}
                >
                  <Pencil size={14} />
                </Link>
                <button
                  onClick={() => handleDelete(story.id)}
                  disabled={deletingId === story.id}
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
      )}
    </div>
  )
}