'use client'

import { useState } from 'react'
import { Search, ChevronUp, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface Column<T> {
  key: keyof T | string
  label: string
  render?: (value: unknown, row: T) => React.ReactNode
  sortable?: boolean
  width?: string
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  searchable?: boolean
  searchKeys?: (keyof T)[]
  emptyMessage?: string
  loading?: boolean
}

export default function DataTable<T extends { id: string }>({
  data,
  columns,
  searchable = true,
  searchKeys = [],
  emptyMessage = 'No data found',
  loading = false,
}: DataTableProps<T>) {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  // Filter
  const filtered = data.filter((row) => {
    if (!search) return true
    return searchKeys.some((key) => {
      const value = row[key]
      return String(value).toLowerCase().includes(search.toLowerCase())
    })
  })

  // Sort
  const sorted = sortKey
    ? [...filtered].sort((a, b) => {
        const aVal = String((a as Record<string, unknown>)[sortKey] || '')
        const bVal = String((b as Record<string, unknown>)[sortKey] || '')
        return sortDir === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal)
      })
    : filtered

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Search */}
      {searchable && (
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9B8EA0]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className={cn(
              'w-full pl-9 pr-4 py-2.5',
              'border border-[#E8D5C4] rounded-btn',
              'font-body text-sm text-[#2C2C2C]',
              'bg-[#FFFDF9]',
              'focus:outline-none focus:border-[#3D1F5E]',
              'placeholder:text-[#9B8EA0]',
              'transition-colors duration-200',
              'max-w-sm'
            )}
          />
        </div>
      )}

      {/* Table */}
      <div
        className={cn(
          'rounded-card border border-[#E8D5C4]',
          'overflow-hidden bg-[#FFFDF9]'
        )}
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Head */}
            <thead>
              <tr className="border-b border-[#E8D5C4] bg-[#FAF6F1]">
                {columns.map((col) => (
                  <th
                    key={String(col.key)}
                    className={cn(
                      'text-left px-4 py-3',
                      'font-body text-xs tracking-widest uppercase',
                      'text-[#9B8EA0]',
                      col.sortable && 'cursor-pointer hover:text-[#3D1F5E]',
                      col.width && `w-${col.width}`
                    )}
                    onClick={() =>
                      col.sortable && handleSort(String(col.key))
                    }
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {col.sortable && (
                        <span className="flex flex-col">
                          <ChevronUp
                            size={10}
                            className={cn(
                              sortKey === col.key && sortDir === 'asc'
                                ? 'text-[#3D1F5E]'
                                : 'text-[#E8D5C4]'
                            )}
                          />
                          <ChevronDown
                            size={10}
                            className={cn(
                              sortKey === col.key && sortDir === 'desc'
                                ? 'text-[#3D1F5E]'
                                : 'text-[#E8D5C4]'
                            )}
                          />
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-12"
                  >
                    <span className="editorial-label text-[#9B8EA0]">
                      Loading...
                    </span>
                  </td>
                </tr>
              ) : sorted.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-12"
                  >
                    <span className="font-body text-sm text-[#9B8EA0]">
                      {emptyMessage}
                    </span>
                  </td>
                </tr>
              ) : (
                sorted.map((row, rowIndex) => (
                  <tr
                    key={row.id}
                    className={cn(
                      'border-b border-[#E8D5C4] last:border-0',
                      'hover:bg-[#FAF6F1]',
                      'transition-colors duration-150'
                    )}
                  >
                    {columns.map((col) => (
                      <td
                        key={String(col.key)}
                        className="px-4 py-3"
                      >
                        {col.render
                          ? col.render(
                              (row as Record<string, unknown>)[
                                String(col.key)
                              ],
                              row
                            )
                          : String(
                              (row as Record<string, unknown>)[
                                String(col.key)
                              ] ?? ''
                            )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Count */}
      {!loading && (
        <p className="font-body text-xs text-[#9B8EA0]">
          Showing {sorted.length} of {data.length} items
        </p>
      )}
    </div>
  )
}