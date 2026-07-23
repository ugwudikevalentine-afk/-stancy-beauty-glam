'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'
import type { Story, StoryInput, ApiResponse } from '@/types'

function isReady(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export async function getStories(): Promise<Story[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('stories')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    return (data as Story[]) || []
  } catch {
    return []
  }
}

export async function getAllStoriesAdmin(): Promise<Story[]> {
  if (!supabaseAdmin) return []
  try {
    const { data } = await supabaseAdmin
      .from('stories')
      .select('*')
      .order('created_at', { ascending: false })
    return (data as Story[]) || []
  } catch {
    return []
  }
}

export async function getStoryById(id: string): Promise<Story | null> {
  if (!supabaseAdmin) return null
  try {
    const { data } = await supabaseAdmin.from('stories').select('*').eq('id', id).single()
    return (data as Story) || null
  } catch {
    return null
  }
}

export async function createStory(input: StoryInput): Promise<ApiResponse<Story>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { data, error } = await supabaseAdmin.from('stories').insert([input]).select().single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as Story, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to create story', success: false }
  }
}

export async function updateStory(id: string, input: Partial<StoryInput>): Promise<ApiResponse<Story>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { data, error } = await supabaseAdmin.from('stories').update(input).eq('id', id).select().single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: data as Story, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to update story', success: false }
  }
}

export async function deleteStory(id: string): Promise<ApiResponse<null>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { error } = await supabaseAdmin.from('stories').delete().eq('id', id)
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    return { data: null, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to delete story', success: false }
  }
}