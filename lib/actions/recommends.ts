'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import type { Recommend, RecommendInput, ApiResponse } from '@/types'

function isReady(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export async function getRecommends(): Promise<Recommend[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('recommends')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    return (data as Recommend[]) || []
  } catch {
    return []
  }
}

export async function getRecommendById(id: string): Promise<Recommend | null> {
  if (!isReady()) return null
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase.from('recommends').select('*').eq('id', id).single()
    return (data as Recommend) || null
  } catch {
    return null
  }
}

export async function getAllRecommendsAdmin(): Promise<Recommend[]> {
  if (!supabaseAdmin) return []
  try {
    const { data } = await supabaseAdmin.from('recommends').select('*').order('created_at', { ascending: false })
    return (data as Recommend[]) || []
  } catch {
    return []
  }
}

export async function createRecommend(input: RecommendInput): Promise<ApiResponse<Recommend>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { data, error } = await supabaseAdmin.from('recommends').insert([input]).select().single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as Recommend, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to create recommend', success: false }
  }
}

export async function updateRecommend(id: string, input: Partial<RecommendInput>): Promise<ApiResponse<Recommend>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { data, error } = await supabaseAdmin.from('recommends').update(input).eq('id', id).select().single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as Recommend, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to update recommend', success: false }
  }
}

export async function deleteRecommend(id: string): Promise<ApiResponse<null>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { error } = await supabaseAdmin.from('recommends').delete().eq('id', id)
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: null, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to delete recommend', success: false }
  }
}