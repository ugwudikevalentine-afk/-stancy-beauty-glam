'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import DataTable from '@/components/admin/DataTable'
import { deleteProduct } from '@/lib/actions/products'
import { cn } from '@/lib/utils/cn'
import type { Product } from '@/types'

interface ProductsTableProps {
  products: Product[]
}

export default function ProductsTable({ products }: ProductsTableProps) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this product? This cannot be undone.')) return
    setDeletingId(id)
    try {
      const result = await deleteProduct(id)
      if (result.success) {
        toast.success('Product deleted')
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
      key: 'image',
      label: 'Image',
      render: (_: unknown, row: Product) => (
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#E8D5C4] flex-shrink-0">
          {row.images?.[0] && (
            <img
              src={row.images[0]}
              alt={row.name}
              className="w-full h-full object-cover"
            />
          )}
        </div>
      ),
    },
    {
      key: 'name',
      label: 'Product',
      sortable: true,
      render: (_: unknown, row: Product) => (
        <div>
          <p className="font-body text-sm font-medium text-[#3D1F5E]">
            {row.name}
          </p>
          <p className="font-body text-xs text-[#9B8EA0]">
            {row.category}
          </p>
        </div>
      ),
    },
    {
      key: 'price',
      label: 'Price',
      sortable: true,
      render: (value: unknown) => (
        <span className="font-body text-sm text-[#3D1F5E]">
          ₦{Number(value).toLocaleString()}
        </span>
      ),
    },
    {
      key: 'availability',
      label: 'Status',
      render: (value: unknown) => {
        const val = value as string
        return (
          <span className={cn(
            'font-body text-xs px-2 py-1 rounded-full',
            val === 'available'
              ? 'bg-green-100 text-green-700'
              : val === 'sold-out'
              ? 'bg-red-100 text-red-600'
              : 'bg-yellow-100 text-yellow-700'
          )}>
            {val}
          </span>
        )
      },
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
      render: (_: unknown, row: Product) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/products/${row.id}`}
            className={cn(
              'p-2 rounded-btn',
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
          {products.length} total products
        </p>
        <Link
          href="/admin/products/new"
          className={cn(
            'flex items-center gap-2',
            'bg-[#3D1F5E] text-[#FAF6F1]',
            'px-5 py-2.5 rounded-btn',
            'font-body text-sm tracking-wide',
            'hover:bg-[#C9A84C] hover:text-[#3D1F5E]',
            'transition-all duration-200'
          )}
        >
          <Plus size={16} />
          Add Product
        </Link>
      </div>

      <DataTable
        data={products}
        columns={columns}
        searchable
        searchKeys={['name', 'category']}
        emptyMessage="No products yet. Add your first product."
      />
    </div>
  )
}