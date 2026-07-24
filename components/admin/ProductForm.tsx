'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import ImageUploader from '@/components/admin/ImageUploader'
import { productSchema, type ProductFormData } from '@/lib/validations/product.schema'
import { createProduct, updateProduct } from '@/lib/actions/products'
import { cn } from '@/lib/utils/cn'
import type { Product, ProductInput } from '@/types'

interface ProductFormProps {
  product?: Product
  mode: 'create' | 'edit'
}

const categories = [
  { value: 'mens', label: "Men's" },
  { value: 'womens', label: "Women's" },
  { value: 'fragrance', label: 'Fragrance' },
  { value: 'skincare', label: 'Skincare' },
  { value: 'diffuser', label: 'Diffuser' },
  { value: 'gift-set', label: 'Gift Set' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'beauty', label: 'Beauty' },
]

const collectionTypes = [
  { value: '', label: 'None' },
  { value: 'featured', label: 'Best Sellers' },
  { value: 'trending', label: 'Trending' },
  { value: 'new-arrival', label: 'New Arrivals' },
  { value: 'staff-pick', label: 'Staff Picks' },
]

const availabilityOptions = [
  { value: 'available', label: 'Available' },
  { value: 'sold-out', label: 'Sold Out' },
  { value: 'coming-soon', label: 'Coming Soon' },
]

// AVAILABLE TAGS — shown as checkboxes
const availableTags = [
  { value: 'featured',          label: '⭐ Featured' },
  { value: 'new-arrival',       label: '✨ New Arrival' },
  { value: 'trending',          label: '🔥 Trending' },
  { value: 'staff-pick',        label: '💎 Staff Pick' },
  { value: 'best-seller',       label: '🏆 Best Seller' },
  { value: 'recommends',        label: '👌 STANCY Recommends' },
  { value: 'mens-collection',   label: "👔 Men's Collection" },
  { value: 'womens-collection', label: "👗 Women's Collection" },
  { value: 'gift-set',          label: '🎁 Gift Set' },
  { value: 'beauty',            label: '💄 Beauty' },
]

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

export default function ProductForm({
  product,
  mode,
}: ProductFormProps) {
  const router = useRouter()
  const [images, setImages] = useState<string[]>(
    product?.images || []
  )
  const [selectedTags, setSelectedTags] = useState<string[]>(
    product?.tags || []
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: {
      name: product?.name || '',
      description: product?.description || '',
      price: product?.price || 0,
      category: product?.category || 'beauty',
      collection_type: product?.collection_type || null,
      availability: product?.availability || 'available',
      images: product?.images || [],
      tags: product?.tags || [],
      is_featured: product?.is_featured || false,
      is_active: product?.is_active ?? true,
      sort_order: product?.sort_order || 0,
    },
  })

  const handleImagesChange = (newImages: string[]) => {
    setImages(newImages)
    setValue('images', newImages, { shouldValidate: true })
  }

  const toggleTag = (tag: string) => {
    const newTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag]
    setSelectedTags(newTags)
    setValue('tags', newTags)
  }

  const onSubmit = async (data: ProductFormData) => {
    if (images.length === 0) {
      toast.error('Please upload at least one image')
      return
    }

    setIsSubmitting(true)

    try {
      const payload: ProductInput = {
        name: data.name,
        description: data.description,
        price: data.price,
        category: data.category,
        collection_type: data.collection_type ?? null,
        availability: data.availability,
        images: images,
        tags: selectedTags,
        is_featured: data.is_featured ?? false,
        is_active: data.is_active ?? true,
        sort_order: data.sort_order ?? 0,
      }

      let result

      if (mode === 'create') {
        result = await createProduct(payload)
      } else {
        result = await updateProduct(product!.id, payload)
      }

      if (result.success) {
        toast.success(
          mode === 'create'
            ? 'Product created successfully!'
            : 'Product updated successfully!'
        )
        router.push('/admin/products')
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

        {/* Left — Main Details */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* Basic Info Card */}
          <div className={cn(
            'bg-[#FFFDF9] rounded-card p-6',
            'border border-[#E8D5C4]',
            'flex flex-col gap-5'
          )}>
            <h3 className="font-display font-light text-lg text-[#3D1F5E]">
              Product Information
            </h3>
            <div className="gold-divider" />

            {/* Name */}
            <div>
              <label className={labelStyles}>Product Name *</label>
              <input
                {...register('name')}
                placeholder="e.g. Arabian Oud Perfume"
                className={inputStyles}
              />
              {errors.name && (
                <p className="font-body text-xs text-red-500 mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className={labelStyles}>Description *</label>
              <textarea
                {...register('description')}
                rows={4}
                placeholder="Describe the product..."
                className={cn(inputStyles, 'resize-none')}
              />
              {errors.description && (
                <p className="font-body text-xs text-red-500 mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>

            {/* Price */}
            <div>
              <label className={labelStyles}>Price (₦) *</label>
              <input
                {...register('price', { valueAsNumber: true })}
                type="number"
                placeholder="e.g. 15000"
                className={inputStyles}
              />
              {errors.price && (
                <p className="font-body text-xs text-red-500 mt-1">
                  {errors.price.message}
                </p>
              )}
            </div>

            {/* Category + Collection Type */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelStyles}>Primary Category *</label>
                <select
                  {...register('category')}
                  className={inputStyles}
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelStyles}>Collection Type</label>
                <select
                  {...register('collection_type')}
                  className={inputStyles}
                >
                  {collectionTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Availability */}
            <div>
              <label className={labelStyles}>Availability *</label>
              <select
                {...register('availability')}
                className={inputStyles}
              >
                {availabilityOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* TAGS CARD */}
          <div className={cn(
            'bg-[#FFFDF9] rounded-card p-6',
            'border border-[#E8D5C4]',
            'flex flex-col gap-5'
          )}>
            <div>
              <h3 className="font-display font-light text-lg text-[#3D1F5E]">
                Show This Product In
              </h3>
              <p className="font-body text-xs text-[#9B8EA0] mt-1">
                Select all sections where this product should appear.
                One product can be in multiple sections.
              </p>
            </div>
            <div className="gold-divider" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {availableTags.map((tag) => (
                <label
                  key={tag.value}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-btn cursor-pointer',
                    'border transition-all duration-200',
                    selectedTags.includes(tag.value)
                      ? 'border-[#3D1F5E] bg-[#3D1F5E]/5'
                      : 'border-[#E8D5C4] hover:border-[#3D1F5E]/50'
                  )}
                >
                  <input
                    type="checkbox"
                    checked={selectedTags.includes(tag.value)}
                    onChange={() => toggleTag(tag.value)}
                    className="w-5 h-5 accent-[#3D1F5E]"
                  />
                  <span className="font-body text-sm text-[#3D1F5E]">
                    {tag.label}
                  </span>
                </label>
              ))}
            </div>

            {selectedTags.length > 0 && (
              <div className="pt-3 border-t border-[#E8D5C4]">
                <p className="font-body text-xs text-[#9B8EA0] mb-2">
                  Selected: {selectedTags.length} tag{selectedTags.length !== 1 ? 's' : ''}
                </p>
                <div className="flex flex-wrap gap-1">
                  {selectedTags.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        'font-body text-xs px-2 py-1 rounded-full',
                        'bg-[#3D1F5E] text-[#FAF6F1]'
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Images Card */}
          <div className={cn(
            'bg-[#FFFDF9] rounded-card p-6',
            'border border-[#E8D5C4]',
            'flex flex-col gap-5'
          )}>
            <h3 className="font-display font-light text-lg text-[#3D1F5E]">
              Product Images
            </h3>
            <div className="gold-divider" />
            <ImageUploader
              value={images}
              onChange={handleImagesChange}
              maxImages={5}
              bucket="product-images"
            />
            {errors.images && (
              <p className="font-body text-xs text-red-500 mt-1">
                {errors.images.message}
              </p>
            )}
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

            {/* Featured Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-body text-sm text-[#3D1F5E]">
                  Featured Product
                </p>
                <p className="font-body text-xs text-[#9B8EA0]">
                  Show in featured collections
                </p>
              </div>
              <input
                {...register('is_featured')}
                type="checkbox"
                className="w-5 h-5 accent-[#3D1F5E]"
              />
            </div>

            {/* Active Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="font-body text-sm text-[#3D1F5E]">
                  Active / Visible
                </p>
                <p className="font-body text-xs text-[#9B8EA0]">
                  Show on public website
                </p>
              </div>
              <input
                {...register('is_active')}
                type="checkbox"
                className="w-5 h-5 accent-[#3D1F5E]"
              />
            </div>

            {/* Sort Order */}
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

          {/* Submit */}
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
              ? 'Create Product'
              : 'Update Product'}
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