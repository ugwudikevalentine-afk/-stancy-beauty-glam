'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import ImageUploader from '@/components/admin/ImageUploader'
import { storySchema, type StoryFormData } from '@/lib/validations/story.schema'
import { createStory, updateStory } from '@/lib/actions/stories'
import { cn } from '@/lib/utils/cn'
import type { Story, StoryInput } from '@/types'

interface StoryFormProps {
  story?: Story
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

export default function StoryForm({
  story,
  mode,
}: StoryFormProps) {
  const router = useRouter()
  const [storyImages, setStoryImages] = useState<string[]>(
    story?.image_url ? [story.image_url] : []
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StoryFormData>({
    resolver: zodResolver(storySchema) as any,
    defaultValues: {
      customer_name: story?.customer_name || '',
      review_text: story?.review_text || '',
      product_name: story?.product_name || '',
      rating: story?.rating || 5,
      image_url: story?.image_url || null,
      is_active: story?.is_active ?? true,
      sort_order: story?.sort_order || 0,
    },
  })

  const onSubmit = async (data: StoryFormData) => {
    setIsSubmitting(true)
    try {
      const payload: StoryInput = {
        customer_name: data.customer_name,
        review_text: data.review_text,
        product_name: data.product_name ?? null,
        rating: data.rating ?? 5,
        image_url: storyImages[0] || null,
        is_active: data.is_active ?? true,
        sort_order: data.sort_order ?? 0,
      }

      let result
      if (mode === 'create') {
        result = await createStory(payload)
      } else {
        result = await updateStory(story!.id, payload)
      }

      if (result.success) {
        toast.success(
          mode === 'create' ? 'Story added!' : 'Story updated!'
        )
        router.push('/admin/stories')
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
      className="max-w-2xl flex flex-col gap-6"
    >
      <div className={cn(
        'bg-[#FFFDF9] rounded-card p-6',
        'border border-[#E8D5C4]',
        'flex flex-col gap-5'
      )}>
        <h3 className="font-display font-light text-lg text-[#3D1F5E]">
          Customer Story
        </h3>
        <div className="gold-divider" />

        {/* Customer Name */}
        <div>
          <label className={labelStyles}>Customer Name *</label>
          <input
            {...register('customer_name')}
            placeholder="e.g. Amaka O."
            className={inputStyles}
          />
          {errors.customer_name && (
            <p className="font-body text-xs text-red-500 mt-1">
              {errors.customer_name.message}
            </p>
          )}
        </div>

        {/* Review */}
        <div>
          <label className={labelStyles}>Review Text *</label>
          <textarea
            {...register('review_text')}
            rows={4}
            placeholder="Customer review..."
            className={cn(inputStyles, 'resize-none')}
          />
          {errors.review_text && (
            <p className="font-body text-xs text-red-500 mt-1">
              {errors.review_text.message}
            </p>
          )}
        </div>

        {/* Product Name + Rating */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelStyles}>Product Name</label>
            <input
              {...register('product_name')}
              placeholder="Optional"
              className={inputStyles}
            />
          </div>
          <div>
            <label className={labelStyles}>Rating (1-5)</label>
            <input
              {...register('rating', { valueAsNumber: true })}
              type="number"
              min={1}
              max={5}
              className={inputStyles}
            />
          </div>
        </div>

        {/* Customer Photo */}
        <div>
          <label className={labelStyles}>
            Customer Photo (Optional)
          </label>
          <ImageUploader
            value={storyImages}
            onChange={setStoryImages}
            maxImages={1}
            bucket="story-images"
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
            {...register('is_active')}
            type="checkbox"
            className="w-5 h-5 accent-[#3D1F5E]"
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
            ? 'Add Story'
            : 'Update Story'}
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