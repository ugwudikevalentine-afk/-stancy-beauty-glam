'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import ImageUploader from '@/components/admin/ImageUploader'
import { journalSchema, type JournalFormData } from '@/lib/validations/journal.schema'
import { createJournalPost, updateJournalPost } from '@/lib/actions/journal'
import { cn } from '@/lib/utils/cn'
import type { JournalPost, JournalInput } from '@/types'

interface JournalFormProps {
  post?: JournalPost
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

const categories = [
  { value: 'styling', label: 'Styling' },
  { value: 'scent-stories', label: 'Scent Stories' },
  { value: 'new-arrivals', label: 'New Arrivals' },
  { value: 'behind-brand', label: 'Behind The Brand' },
  { value: 'seasonal', label: 'Seasonal' },
  { value: 'gift-guide', label: 'Gift Guide' },
  { value: 'customer', label: 'Customer Feature' },
]

export default function JournalForm({
  post,
  mode,
}: JournalFormProps) {
  const router = useRouter()
  const [coverImages, setCoverImages] = useState<string[]>(
    post?.cover_image ? [post.cover_image] : []
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JournalFormData>({
    resolver: zodResolver(journalSchema) as any,
    defaultValues: {
      title: post?.title || '',
      excerpt: post?.excerpt || '',
      content: post?.content || '',
      category: post?.category || undefined,
      cover_image: post?.cover_image || undefined,
      media_type: post?.media_type || 'image',
      video_url: post?.video_url || undefined,
      is_published: post?.is_published ?? true,
      is_featured: post?.is_featured || false,
      sort_order: post?.sort_order || 0,
    },
  })

  const onSubmit = async (data: JournalFormData) => {
    setIsSubmitting(true)
    try {
      const payload: JournalInput = {
        title: data.title,
        excerpt: data.excerpt ?? null,
        content: data.content ?? null,
        category: data.category ?? null,
        cover_image: coverImages[0] || null,
        media_type: data.media_type ?? 'image',
        video_url: data.video_url ?? null,
        is_published: data.is_published ?? true,
        is_featured: data.is_featured ?? false,
        sort_order: data.sort_order ?? 0,
      }

      let result
      if (mode === 'create') {
        result = await createJournalPost(payload)
      } else {
        result = await updateJournalPost(post!.id, payload)
      }

      if (result.success) {
        toast.success(
          mode === 'create'
            ? 'Journal post created!'
            : 'Journal post updated!'
        )
        router.push('/admin/journal')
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
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left — Content */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className={cn(
            'bg-[#FFFDF9] rounded-card p-6',
            'border border-[#E8D5C4]',
            'flex flex-col gap-5'
          )}>
            <h3 className="font-display font-light text-lg text-[#3D1F5E]">
              Post Content
            </h3>
            <div className="gold-divider" />

            {/* Title */}
            <div>
              <label className={labelStyles}>Title *</label>
              <input
                {...register('title')}
                placeholder="Post title..."
                className={inputStyles}
              />
              {errors.title && (
                <p className="font-body text-xs text-red-500 mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Excerpt */}
            <div>
              <label className={labelStyles}>Excerpt</label>
              <textarea
                {...register('excerpt')}
                rows={2}
                placeholder="Short description..."
                className={cn(inputStyles, 'resize-none')}
              />
            </div>

            {/* Content */}
            <div>
              <label className={labelStyles}>Content</label>
              <textarea
                {...register('content')}
                rows={8}
                placeholder="Full post content..."
                className={cn(inputStyles, 'resize-none')}
              />
            </div>

            {/* Category + Media Type */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelStyles}>Category</label>
                <select
                  {...register('category')}
                  className={inputStyles}
                >
                  <option value="">None</option>
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelStyles}>Media Type</label>
                <select
                  {...register('media_type')}
                  className={inputStyles}
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>
            </div>

            {/* Video URL */}
            <div>
              <label className={labelStyles}>
                Video URL (if video type)
              </label>
              <input
                {...register('video_url')}
                placeholder="https://..."
                className={inputStyles}
              />
            </div>
          </div>

          {/* Cover Image */}
          <div className={cn(
            'bg-[#FFFDF9] rounded-card p-6',
            'border border-[#E8D5C4]',
            'flex flex-col gap-5'
          )}>
            <h3 className="font-display font-light text-lg text-[#3D1F5E]">
              Cover Image
            </h3>
            <div className="gold-divider" />
            <ImageUploader
              value={coverImages}
              onChange={setCoverImages}
              maxImages={1}
              bucket="journal-media"
            />
          </div>
        </div>

        {/* Right — Settings */}
        <div className="flex flex-col gap-6">
          <div className={cn(
            'bg-[#FFFDF9] rounded-card p-6',
            'border border-[#E8D5C4]',
            'flex flex-col gap-5'
          )}>
            <h3 className="font-display font-light text-lg text-[#3D1F5E]">
              Settings
            </h3>
            <div className="gold-divider" />

            <div className="flex items-center justify-between">
              <div>
                <p className="font-body text-sm text-[#3D1F5E]">
                  Published
                </p>
                <p className="font-body text-xs text-[#9B8EA0]">
                  Visible on website
                </p>
              </div>
              <input
                {...register('is_published')}
                type="checkbox"
                className="w-5 h-5 accent-[#3D1F5E]"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-body text-sm text-[#3D1F5E]">
                  Featured
                </p>
                <p className="font-body text-xs text-[#9B8EA0]">
                  Show as hero post
                </p>
              </div>
              <input
                {...register('is_featured')}
                type="checkbox"
                className="w-5 h-5 accent-[#3D1F5E]"
              />
            </div>

            <div>
              <label className={labelStyles}>Sort Order</label>
              <input
                {...register('sort_order', { valueAsNumber: true })}
                type="number"
                placeholder="0"
                className={inputStyles}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={cn(
              'w-full py-4 rounded-btn',
              'bg-[#3D1F5E] text-[#FAF6F1]',
              'font-body text-sm tracking-widest uppercase',
              'hover:bg-[#C9A84C] hover:text-[#3D1F5E]',
              'disabled:opacity-60 disabled:cursor-not-allowed',
              'transition-all duration-300'
            )}
          >
            {isSubmitting
              ? 'Saving...'
              : mode === 'create'
              ? 'Publish Post'
              : 'Update Post'}
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className={cn(
              'w-full py-3 rounded-btn',
              'border border-[#E8D5C4]',
              'font-body text-sm text-[#9B8EA0]',
              'hover:border-[#3D1F5E] hover:text-[#3D1F5E]',
              'transition-all duration-200'
            )}
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}