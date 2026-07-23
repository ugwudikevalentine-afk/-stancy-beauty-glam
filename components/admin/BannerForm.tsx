'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import ImageUploader from '@/components/admin/ImageUploader'
import { createBanner, updateBanner } from '@/lib/actions/banners'
import { cn } from '@/lib/utils/cn'
import type { Banner } from '@/types'

interface BannerFormProps {
  banner?: Banner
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

export default function BannerForm({
  banner,
  mode,
}: BannerFormProps) {
  const router = useRouter()
  const [bannerImages, setBannerImages] = useState<string[]>(
    banner?.image_url ? [banner.image_url] : []
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isActive, setIsActive] = useState(banner?.is_active ?? true)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    if (bannerImages.length === 0) {
      toast.error('Please upload a banner image')
      return
    }

    setIsSubmitting(true)

    try {
      const payload = {
        title: formData.get('title') as string || null,
        subtitle: formData.get('subtitle') as string || null,
        image_url: bannerImages[0],
        video_url: formData.get('video_url') as string || null,
        cta_primary: formData.get('cta_primary') as string || 'Explore Collections',
        cta_secondary: formData.get('cta_secondary') as string || 'Chat on WhatsApp',
        is_active: isActive,
        sort_order: parseInt(formData.get('sort_order') as string) || 0,
      }

      let result
      if (mode === 'create') {
        result = await createBanner(payload)
      } else {
        result = await updateBanner(banner!.id, payload)
      }

      if (result.success) {
        toast.success(
          mode === 'create' ? 'Banner created!' : 'Banner updated!'
        )
        router.push('/admin/banners')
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
          Hero Banner
        </h3>
        <div className="gold-divider" />

        <div>
          <label className={labelStyles}>Title</label>
          <input
            name="title"
            defaultValue={banner?.title || ''}
            placeholder="Optional title overlay"
            className={inputStyles}
          />
        </div>

        <div>
          <label className={labelStyles}>Subtitle</label>
          <input
            name="subtitle"
            defaultValue={banner?.subtitle || ''}
            placeholder="Optional subtitle"
            className={inputStyles}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelStyles}>Primary CTA Text</label>
            <input
              name="cta_primary"
              defaultValue={banner?.cta_primary || 'Explore Collections'}
              className={inputStyles}
            />
          </div>
          <div>
            <label className={labelStyles}>Secondary CTA Text</label>
            <input
              name="cta_secondary"
              defaultValue={banner?.cta_secondary || 'Chat on WhatsApp'}
              className={inputStyles}
            />
          </div>
        </div>

        <div>
          <label className={labelStyles}>Sort Order</label>
          <input
            name="sort_order"
            type="number"
            defaultValue={banner?.sort_order || 0}
            className={inputStyles}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-body text-sm text-[#3D1F5E]">Active</p>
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

        <div>
          <label className={labelStyles}>Banner Image *</label>
          <ImageUploader
            value={bannerImages}
            onChange={setBannerImages}
            maxImages={1}
            bucket="banner-media"
          />
        </div>
      </div>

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
          {isSubmitting ? 'Saving...' : mode === 'create' ? 'Create Banner' : 'Update Banner'}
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