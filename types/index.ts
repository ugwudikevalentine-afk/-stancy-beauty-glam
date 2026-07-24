// =========================================
// STANCY'S BEAUTY GLAM — GLOBAL TYPES
// =========================================

// ─────────────────────────────────────────
// PRODUCT TYPES
// ─────────────────────────────────────────

export type ProductCategory =
  | 'mens'
  | 'womens'
  | 'fragrance'
  | 'skincare'
  | 'diffuser'
  | 'gift-set'
  | 'accessories'
  | 'beauty'

export type CollectionType =
  | 'featured'
  | 'new-arrival'
  | 'trending'
  | 'staff-pick'

export type Availability =
  | 'available'
  | 'sold-out'
  | 'coming-soon'

export type ProductTag =
  | 'featured'
  | 'new-arrival'
  | 'trending'
  | 'staff-pick'
  | 'best-seller'
  | 'recommends'
  | 'mens-collection'
  | 'womens-collection'
  | 'gift-set'
  | 'beauty'

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  category: ProductCategory
  collection_type: CollectionType | null
  availability: Availability
  images: string[]
  tags: string[]
  is_featured: boolean
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export type ProductInput = {
  name: string
  description: string
  price: number
  category: ProductCategory
  collection_type: CollectionType | null
  availability: Availability
  images: string[]
  tags: string[]
  is_featured: boolean
  is_active: boolean
  sort_order: number
}

// ─────────────────────────────────────────
// JOURNAL TYPES
// ─────────────────────────────────────────

export type JournalCategory =
  | 'styling'
  | 'scent-stories'
  | 'new-arrivals'
  | 'behind-brand'
  | 'seasonal'
  | 'gift-guide'
  | 'customer'

export type MediaType = 'image' | 'video'

export interface JournalPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  category: JournalCategory | null
  cover_image: string | null
  media_type: MediaType
  video_url: string | null
  is_published: boolean
  is_featured: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export type JournalInput = {
  title: string
  excerpt: string | null
  content: string | null
  category: JournalCategory | null
  cover_image: string | null
  media_type: MediaType
  video_url: string | null
  is_published: boolean
  is_featured: boolean
  sort_order: number
}

// ─────────────────────────────────────────
// STORY TYPES
// ─────────────────────────────────────────

export interface Story {
  id: string
  customer_name: string
  review_text: string
  product_name: string | null
  rating: number
  image_url: string | null
  is_active: boolean
  sort_order: number
  created_at: string
}

export type StoryInput = {
  customer_name: string
  review_text: string
  product_name: string | null
  rating: number
  image_url: string | null
  is_active: boolean
  sort_order: number
}

// ─────────────────────────────────────────
// BANNER TYPES
// ─────────────────────────────────────────

export interface Banner {
  id: string
  title: string | null
  subtitle: string | null
  image_url: string
  video_url: string | null
  cta_primary: string
  cta_secondary: string
  is_active: boolean
  sort_order: number
  created_at: string
}

export type BannerInput = {
  title: string | null
  subtitle: string | null
  image_url: string
  video_url: string | null
  cta_primary: string
  cta_secondary: string
  is_active: boolean
  sort_order: number
}

// ─────────────────────────────────────────
// STANCY EDIT TYPES
// ─────────────────────────────────────────

export interface StancyEdit {
  id: string
  title: string
  subtitle: string | null
  cover_image: string | null
  product_ids: string[]
  whatsapp_message: string | null
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

export type StancyEditInput = {
  title: string
  subtitle: string | null
  cover_image: string | null
  product_ids: string[]
  whatsapp_message: string | null
  is_active: boolean
  sort_order: number
}

// ─────────────────────────────────────────
// RECOMMEND TYPES
// ─────────────────────────────────────────

export interface Recommend {
  id: string
  title: string
  description: string | null
  product_ids: string[]
  cover_image: string | null
  whatsapp_message: string | null
  is_active: boolean
  sort_order: number
  created_at: string
}

export type RecommendInput = {
  title: string
  description: string | null
  product_ids: string[]
  cover_image: string | null
  whatsapp_message: string | null
  is_active: boolean
  sort_order: number
}

// ─────────────────────────────────────────
// ADMIN TYPES
// ─────────────────────────────────────────

export interface AdminUser {
  id: string
  email: string
  created_at: string
}

// ─────────────────────────────────────────
// WHATSAPP TYPES
// ─────────────────────────────────────────

export type GiftOccasion =
  | 'him'
  | 'her'
  | 'birthday'
  | 'anniversary'
  | 'wedding'
  | 'just-because'

// ─────────────────────────────────────────
// API RESPONSE TYPES
// ─────────────────────────────────────────

export interface ApiResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  count: number
  error: string | null
  success: boolean
}

// ─────────────────────────────────────────
// FORM STATE TYPES
// ─────────────────────────────────────────

export interface FormState {
  success: boolean
  error: string | null
  message: string | null
}

// ─────────────────────────────────────────
// NAV TYPES
// ─────────────────────────────────────────

export interface NavLink {
  label: string
  href: string
}

// ─────────────────────────────────────────
// SECTION PROPS TYPES (shared)
// ─────────────────────────────────────────

export interface SectionHeaderProps {
  label?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
  theme?: 'light' | 'dark'
}