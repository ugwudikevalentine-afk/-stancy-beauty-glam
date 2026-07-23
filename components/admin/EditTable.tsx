'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Trash2, Pencil } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { deleteStancyEdit } from '@/lib/actions/edit'
import { cn } from '@/lib/utils/cn'
import type { StancyEdit } from '@/types'

interface EditTableProps {
  edits: StancyEdit[]
}

export default function EditTable({ edits }: EditTableProps) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this edit collection? This cannot be undone.')) return
    setDeletingId(id)
    try {
      const result = await deleteStancyEdit(id)
      if (result.success) {
        toast.success('Edit collection deleted')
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
          {edits.length} edit collections
        </p>
        <Link
          href="/admin/edit/new"
          className={cn(
            'bg-[#3D1F5E] text-[#FAF6F1]',
            'px-5 py-2.5 rounded-btn',
            'font-body text-sm',
            'hover:bg-[#C9A84C] hover:text-[#3D1F5E]',
            'transition-all duration-200'
          )}
        >
          + Add New Edit
        </Link>
      </div>

      {/* Empty State */}
      {edits.length === 0 && (
        <div className={cn(
          'bg-[#FFFDF9] rounded-card p-8',
          'border border-[#E8D5C4]',
          'flex flex-col items-center justify-center',
          'text-center gap-3 py-16'
        )}>
          <span className="editorial-label text-[#9B8EA0]">
            ✦ No Edit Collections Yet ✦
          </span>
          <p className="font-body text-sm text-[#9B8EA0]">
            Add your first seasonal collection above.
          </p>
        </div>
      )}

      {/* Existing Edits */}
      {edits.length > 0 && (
        <div className="flex flex-col gap-4">
          <h3 className="font-display font-light text-lg text-[#3D1F5E]">
            Current Edit Collections
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {edits.map((edit) => (
              <div
                key={edit.id}
                className={cn(
                  'bg-[#FFFDF9] rounded-card p-4',
                  'border border-[#E8D5C4]',
                  'flex flex-col gap-3'
                )}
              >
                {edit.cover_image && (
                  <div className="w-full h-24 rounded-lg overflow-hidden">
                    <img
                      src={edit.cover_image}
                      alt={edit.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <p className="font-display text-lg font-light text-[#3D1F5E]">
                  {edit.title}
                </p>
                {edit.subtitle && (
                  <p className="font-body text-xs text-[#9B8EA0]">
                    {edit.subtitle}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <span className={cn(
                    'font-body text-xs px-2 py-0.5 rounded-full',
                    edit.is_active
                      ? 'bg-green-100 text-green-700'
                      : 'bg-[#E8D5C4] text-[#9B8EA0]'
                  )}>
                    {edit.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/edit/${edit.id}`}
                      className={cn(
                        'p-2 rounded-btn',
                        'text-[#3D1F5E] hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
                        'transition-all duration-200'
                      )}
                    >
                      <Pencil size={14} />
                    </Link>
                    <button
                      onClick={() => handleDelete(edit.id)}
                      disabled={deletingId === edit.id}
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
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}