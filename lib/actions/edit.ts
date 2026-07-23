'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import type { StancyEdit, StancyEditInput, ApiResponse } from '@/types'

function isReady(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export async function getStancyEdit(): Promise<StancyEdit[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('stancy_edit')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    return (data as StancyEdit[]) || []
  } catch {
    return []
  }
}

export async function getStancyEditById(id: string): Promise<StancyEdit | null> {
  if (!isReady()) return null
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase.from('stancy_edit').select('*').eq('id', id).single()
    return (data as StancyEdit) || null
  } catch {
    return null
  }
}

export async function getAllStancyEditAdmin(): Promise<StancyEdit[]> {
  if (!supabaseAdmin) return []
  try {
    const { data } = await supabaseAdmin.from('stancy_edit').select('*').order('created_at', { ascending: false })
    return (data as StancyEdit[]) || []
  } catch {
    return []
  }
}

export async function createStancyEdit(input: StancyEditInput): Promise<ApiResponse<StancyEdit>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { data, error } = await supabaseAdmin.from('stancy_edit').insert([input]).select().single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as StancyEdit, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to create STANCY Edit', success: false }
  }
}

export async function updateStancyEdit(id: string, input: Partial<StancyEditInput>): Promise<ApiResponse<StancyEdit>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { data, error } = await supabaseAdmin
      .from('stancy_edit')
      .update({ ...input, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as StancyEdit, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to update STANCY Edit', success: false }
  }
}

export async function deleteStancyEdit(id: string): Promise<ApiResponse<null>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { error } = await supabaseAdmin.from('stancy_edit').delete().eq('id', id)
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: null, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to delete STANCY Edit', success: false }
  }
}