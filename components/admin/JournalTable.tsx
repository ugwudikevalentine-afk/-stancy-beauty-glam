'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import DataTable from '@/components/admin/DataTable'
import { deleteJournalPost } from '@/lib/actions/journal'
import { cn } from '@/lib/utils/cn'
import type { JournalPost } from '@/types'

interface JournalTableProps {
  posts: JournalPost[]
}

export default function JournalTable({ posts }: JournalTableProps) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this journal post? This cannot be undone.')) return
    setDeletingId(id)
    try {
      const result = await deleteJournalPost(id)
      if (result.success) {
        toast.success('Journal post deleted')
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

  const columns = [
    {
      key: 'cover_image',
      label: 'Cover',
      render: (_: unknown, row: JournalPost) => (
        <div className="w-16 h-10 rounded-lg overflow-hidden bg-[#E8D5C4]">
          {row.cover_image && (
            <img
              src={row.cover_image}
              alt={row.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      ),
    },
    {
      key: 'title',
      label: 'Title',
      sortable: true,
      render: (_: unknown, row: JournalPost) => (
        <div>
          <p className="font-body text-sm font-medium text-[#3D1F5E]">
            {row.title}
          </p>
          <p className="font-body text-xs text-[#9B8EA0]">
            {row.category || 'Uncategorized'}
          </p>
        </div>
      ),
    },
    {
      key: 'is_published',
      label: 'Status',
      render: (value: unknown) => (
        <span className={cn(
          'font-body text-xs px-2 py-1 rounded-full',
          value
            ? 'bg-green-100 text-green-700'
            : 'bg-[#E8D5C4] text-[#9B8EA0]'
        )}>
          {value ? 'Published' : 'Draft'}
        </span>
      ),
    },
    {
      key: 'is_featured',
      label: 'Featured',
      render: (value: unknown) => (
        <span className={cn(
          'font-body text-xs px-2 py-1 rounded-full',
          value
            ? 'bg-[#3D1F5E] text-[#FAF6F1]'
            : 'bg-[#E8D5C4] text-[#9B8EA0]'
        )}>
          {value ? 'Yes' : 'No'}
        </span>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_: unknown, row: JournalPost) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/journal/${row.id}`}
            className={cn(
              'p-2 rounded-btn inline-flex',
              'text-[#3D1F5E] hover:bg-[#3D1F5E] hover:text-[#FAF6F1]',
              'transition-all duration-200'
            )}
          >
            <Pencil size={14} />
          </Link>
          <button
            onClick={() => handleDelete(row.id)}
            disabled={deletingId === row.id}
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
      ),
    },
  ]

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="font-body text-sm text-[#9B8EA0]">
          {posts.length} total posts
        </p>
        <Link
          href="/admin/journal/new"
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
          Add Post
        </Link>
      </div>

      <DataTable
        data={posts}
        columns={columns}
        searchable
        searchKeys={['title', 'category']}
        emptyMessage="No journal posts yet."
      />
    </div>
  )
}