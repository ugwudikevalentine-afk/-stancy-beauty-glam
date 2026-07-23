'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import type { Banner, BannerInput, ApiResponse } from '@/types'

function isReady(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export async function getBanners(): Promise<Banner[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('banners')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    return (data as Banner[]) || []
  } catch {
    return []
  }
}

export async function getBannerById(id: string): Promise<Banner | null> {
  if (!supabaseAdmin) return null
  try {
    const { data } = await supabaseAdmin
      .from('banners')
      .select('*')
      .eq('id', id)
      .single()
    return (data as Banner) || null
  } catch {
    return null
  }
}

export async function getAllBannersAdmin(): Promise<Banner[]> {
  if (!supabaseAdmin) return []
  try {
    const { data } = await supabaseAdmin
      .from('banners')
      .select('*')
      .order('sort_order', { ascending: true })
    return (data as Banner[]) || []
  } catch {
    return []
  }
}

export async function createBanner(
  input: BannerInput
): Promise<ApiResponse<Banner>> {
  if (!supabaseAdmin) {
    return { data: null, error: 'Supabase not configured', success: false }
  }
  try {
    const { data, error } = await supabaseAdmin
      .from('banners')
      .insert([input])
      .select()
      .single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as Banner, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to create banner', success: false }
  }
}

export async function updateBanner(
  id: string,
  input: Partial<BannerInput>
): Promise<ApiResponse<Banner>> {
  if (!supabaseAdmin) {
    return { data: null, error: 'Supabase not configured', success: false }
  }
  try {
    const { data, error } = await supabaseAdmin
      .from('banners')
      .update(input)
      .eq('id', id)
      .select()
      .single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as Banner, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to update banner', success: false }
  }
}

export async function deleteBanner(
  id: string
): Promise<ApiResponse<null>> {
  if (!supabaseAdmin) {
    return { data: null, error: 'Supabase not configured', success: false }
  }
  try {
    const { error } = await supabaseAdmin
      .from('banners')
      .delete()
      .eq('id', id)
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: null, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to delete banner', success: false }
  }
}