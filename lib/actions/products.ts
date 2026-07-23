'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { slugify } from '@/lib/utils/slugify'
import { revalidatePath } from 'next/cache'
import type {
  Product,
  ProductInput,
  ProductCategory,
  CollectionType,
  ApiResponse,
} from '@/types'

function isReady(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export async function getAllProducts(): Promise<Product[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    return (data as Product[]) || []
  } catch {
    return []
  }
}

export async function getProductsByCategory(
  category: ProductCategory,
  limit?: number
): Promise<Product[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    let query = supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .eq('category', category)
      .order('sort_order', { ascending: true })
    if (limit) query = query.limit(limit)
    const { data } = await query
    return (data as Product[]) || []
  } catch {
    return []
  }
}

export async function getFeaturedProducts(
  type?: CollectionType,
  limit: number = 8
): Promise<Product[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    let query = supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .eq('is_featured', true)
      .order('sort_order', { ascending: true })
      .limit(limit)
    if (type) query = query.eq('collection_type', type)
    const { data } = await query
    return (data as Product[]) || []
  } catch {
    return []
  }
}

export async function getFragranceSkinProducts(
  limit: number = 12
): Promise<Product[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .in('category', [
        'fragrance',
        'diffuser',
        'gift-set',
        'skincare',
        'beauty',
      ])
      .order('sort_order', { ascending: true })
      .limit(limit)
    return (data as Product[]) || []
  } catch {
    return []
  }
}

export async function getProductById(
  id: string
): Promise<Product | null> {
  if (!isReady()) return null
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()
    return (data as Product) || null
  } catch {
    return null
  }
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  if (!isReady()) return null
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single()
    return (data as Product) || null
  } catch {
    return null
  }
}

export async function getAllProductsAdmin(): Promise<Product[]> {
  if (!isReady() || !supabaseAdmin) return []
  try {
    const { data } = await supabaseAdmin
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    return (data as Product[]) || []
  } catch {
    return []
  }
}

export async function createProduct(
  input: ProductInput
): Promise<ApiResponse<Product>> {
  if (!supabaseAdmin) {
    return { data: null, error: 'Supabase not configured', success: false }
  }
  try {
    const slug = slugify(input.name)
    const { data, error } = await supabaseAdmin
      .from('products')
      .insert([{ ...input, slug }])
      .select()
      .single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as Product, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to create product', success: false }
  }
}

export async function updateProduct(
  id: string,
  input: Partial<ProductInput>
): Promise<ApiResponse<Product>> {
  if (!supabaseAdmin) {
    return { data: null, error: 'Supabase not configured', success: false }
  }
  try {
    const updates: Record<string, unknown> = {
      ...input,
      updated_at: new Date().toISOString(),
    }
    if (input.name) updates.slug = slugify(input.name)
    const { data, error } = await supabaseAdmin
      .from('products')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as Product, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to update product', success: false }
  }
}

export async function deleteProduct(
  id: string
): Promise<ApiResponse<null>> {
  if (!supabaseAdmin) {
    return { data: null, error: 'Supabase not configured', success: false }
  }
  try {
    const { error } = await supabaseAdmin
      .from('products')
      .delete()
      .eq('id', id)
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: null, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to delete product', success: false }
  }
}