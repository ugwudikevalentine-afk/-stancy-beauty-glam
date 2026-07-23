'use client'

import { useState, useRef, useCallback } from 'react'
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface ImageUploaderProps {
  value: string[]
  onChange: (urls: string[]) => void
  maxImages?: number
  bucket?: string
}

export default function ImageUploader({
  value = [],
  onChange,
  maxImages = 5,
  bucket = 'product-images',
}: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const uploadFile = async (file: File): Promise<string | null> => {
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg']
    if (!allowedTypes.includes(file.type)) {
      setError('Only JPG, PNG, and WebP images are allowed')
      return null
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be less than 5MB')
      return null
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('bucket', bucket)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!data.success) {
        setError(data.error || 'Upload failed')
        return null
      }

      return data.url
    } catch {
      setError('Upload failed. Please try again.')
      return null
    }
  }

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return

      const remainingSlots = maxImages - value.length
      if (remainingSlots <= 0) {
        setError(`Maximum ${maxImages} images allowed`)
        return
      }

      setError(null)
      setUploading(true)

      const filesToUpload = Array.from(files).slice(0, remainingSlots)
      const uploadedUrls: string[] = []

      for (const file of filesToUpload) {
        const url = await uploadFile(file)
        if (url) uploadedUrls.push(url)
      }

      onChange([...value, ...uploadedUrls])
      setUploading(false)
    },
    [value, maxImages, onChange, bucket]
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      handleFiles(e.dataTransfer.files)
    },
    [handleFiles]
  )

  const removeImage = (index: number) => {
    const newImages = value.filter((_, i) => i !== index)
    onChange(newImages)
  }

  const canAddMore = value.length < maxImages

  return (
    <div className="flex flex-col gap-4">
      {/* Upload Area */}
      {canAddMore && (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault()
            setDragOver(true)
          }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            'relative border-2 border-dashed rounded-card',
            'flex flex-col items-center justify-center',
            'py-10 px-6 gap-3',
            'cursor-pointer transition-all duration-200',
            dragOver
              ? 'border-[#C9A84C] bg-[#C9A84C]/5'
              : 'border-[#E8D5C4] hover:border-[#3D1F5E]/40',
            uploading && 'pointer-events-none opacity-60'
          )}
        >
          {uploading ? (
            <>
              <Loader2
                size={32}
                className="text-[#3D1F5E] animate-spin"
              />
              <p className="font-body text-sm text-[#9B8EA0]">
                Uploading...
              </p>
            </>
          ) : (
            <>
              <div
                className={cn(
                  'w-14 h-14 rounded-full',
                  'bg-[#3D1F5E]/10',
                  'flex items-center justify-center'
                )}
              >
                <Upload size={24} className="text-[#3D1F5E]" />
              </div>
              <div className="text-center">
                <p className="font-body text-sm font-medium text-[#3D1F5E]">
                  Click or drag images here
                </p>
                <p className="font-body text-xs text-[#9B8EA0] mt-1">
                  JPG, PNG, WebP · Max 5MB each ·{' '}
                  {maxImages - value.length} slot
                  {maxImages - value.length !== 1 ? 's' : ''} remaining
                </p>
              </div>
            </>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="font-body text-sm text-red-600 bg-red-50 px-3 py-2 rounded-btn">
          {error}
        </p>
      )}

      {/* Image Previews */}
      {value.length > 0 && (
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
          {value.map((url, index) => (
            <div
              key={index}
              className="relative group aspect-square rounded-lg overflow-hidden bg-[#E8D5C4]"
            >
              <img
                src={url}
                alt={`Upload ${index + 1}`}
                className="w-full h-full object-cover"
              />

              {/* Remove Button */}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className={cn(
                  'absolute top-1 right-1',
                  'bg-red-500 text-white',
                  'rounded-full p-1',
                  'opacity-0 group-hover:opacity-100',
                  'transition-opacity duration-200',
                  'shadow-sm'
                )}
                aria-label="Remove image"
              >
                <X size={12} />
              </button>

              {/* Primary Badge */}
              {index === 0 && (
                <div
                  className={cn(
                    'absolute bottom-1 left-1',
                    'bg-[#3D1F5E] text-[#FAF6F1]',
                    'text-[9px] px-1.5 py-0.5 rounded-sm',
                    'font-body'
                  )}
                >
                  Main
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {value.length === 0 && !canAddMore && (
        <div
          className={cn(
            'flex flex-col items-center gap-2',
            'py-8 text-center'
          )}
        >
          <ImageIcon size={32} className="text-[#E8D5C4]" />
          <p className="font-body text-sm text-[#9B8EA0]">
            No images uploaded yet
          </p>
        </div>
      )}
    </div>
  )
}