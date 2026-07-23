'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import ImageUploader from '@/components/admin/ImageUploader'
import { createStancyEdit, updateStancyEdit } from '@/lib/actions/edit'
import { cn } from '@/lib/utils/cn'
import type { StancyEdit } from '@/types'

interface EditFormProps {
  edit?: StancyEdit
  mode: 'create' | 'edit'
}

const inputStyles = cn(
  'w-full px-4 py-3 rounded-btn',
  'border border-[#E8D5C4]',
  'font-body text-sm text-[#2C2C2C]',
  'bg-[#FFFDF9]',
  'focus:outline-none focus:border-[#3D1F5E]',
  'placeholder:text-[#9B8EA0]',
  'transition-colors duration-200'
)

const labelStyles = cn(
  'font-body text-xs tracking-widest uppercase',
  'text-[#9B8EA0] mb-1.5 block'
)

export default function EditForm({ edit, mode }: EditFormProps) {
  const router = useRouter()
  const [coverImages, setCoverImages] = useState<string[]>(
    edit?.cover_image ? [edit.cover_image] : []
  )
  const [isActive, setIsActive] = useState(edit?.is_active ?? true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    setIsSubmitting(true)

    try {
      const whatsappMsg = formData.get('whatsapp_message') as string

      const payload = {
        title: formData.get('title') as string,
        subtitle: formData.get('subtitle') as string || null,
        cover_image: coverImages[0] || null,
        product_ids: [],
        whatsapp_message: whatsappMsg || null,
        is_active: isActive,
        sort_order:
          parseInt(formData.get('sort_order') as string) || 0,
      }

      let result
      if (mode === 'create') {
        result = await createStancyEdit(payload)
      } else {
        result = await updateStancyEdit(edit!.id, payload)
      }

      if (result.success) {
        toast.success(
          mode === 'create'
            ? 'Edit collection created!'
            : 'Edit collection updated!'
        )
        router.push('/admin/edit')
        router.refresh()
      } else {
        toast.error(result.error || 'Something went wrong')
      }
    } catch {
      toast.error('An unexpected error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl flex flex-col gap-6"
    >
      <div
        className={cn(
          'bg-[#FFFDF9] rounded-card p-6',
          'border border-[#E8D5C4]',
          'flex flex-col gap-5'
        )}
      >
        <h3 className="font-display font-light text-lg text-[#3D1F5E]">
          Edit Collection
        </h3>
        <div className="gold-divider" />

        {/* Title */}
        <div>
          <label className={labelStyles}>Collection Title *</label>
          <input
            name="title"
            required
            defaultValue={edit?.title || ''}
            placeholder="e.g. Summer Edit, Wedding Edit"
            className={inputStyles}
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className={labelStyles}>Subtitle</label>
          <input
            name="subtitle"
            defaultValue={edit?.subtitle || ''}
            placeholder="Short description..."
            className={inputStyles}
          />
        </div>

        {/* WhatsApp Message */}
        <div>
          <label className={labelStyles}>
            Custom WhatsApp Message
          </label>
          <textarea
            name="whatsapp_message"
            rows={3}
            defaultValue={edit?.whatsapp_message || ''}
            placeholder="Leave empty for auto-generated message"
            className={cn(inputStyles, 'resize-none')}
          />
        </div>

        {/* Sort Order */}
        <div>
          <label className={labelStyles}>Sort Order</label>
          <input
            name="sort_order"
            type="number"
            defaultValue={edit?.sort_order || 0}
            className={inputStyles}
          />
        </div>

        {/* Active */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-body text-sm text-[#3D1F5E]">
              Active
            </p>
            <p className="font-body text-xs text-[#9B8EA0]">
              Show on website
            </p>
          </div>
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="w-5 h-5 accent-[#3D1F5E]"
          />
        </div>

        {/* Cover Image */}
        <div>
          <label className={labelStyles}>Cover Image</label>
          <ImageUploader
            value={coverImages}
            onChange={setCoverImages}
            maxImages={1}
            bucket="edit-covers"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            'flex-1 py-3 rounded-btn',
            'bg-[#3D1F5E] text-[#FAF6F1]',
            'font-body text-sm tracking-widest uppercase',
            'hover:bg-[#C9A84C] hover:text-[#3D1F5E]',
            'disabled:opacity-60',
            'transition-all duration-300'
          )}
        >
          {isSubmitting
            ? 'Saving...'
            : mode === 'create'
            ? 'Create Edit'
            : 'Update Edit'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className={cn(
            'flex-1 py-3 rounded-btn',
            'border border-[#E8D5C4]',
            'font-body text-sm text-[#9B8EA0]',
            'hover:border-[#3D1F5E]',
            'transition-all duration-200'
          )}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}