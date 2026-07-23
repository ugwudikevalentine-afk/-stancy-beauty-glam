'use server'

import { createServerSupabaseClient } from '@/lib/supabase/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { slugify } from '@/lib/utils/slugify'
import { revalidatePath } from 'next/cache'
import type { JournalPost, JournalInput, ApiResponse } from '@/types'

function isReady(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )
}

export async function getJournalPosts(options?: {
  limit?: number
  featured?: boolean
}): Promise<JournalPost[]> {
  if (!isReady()) return []
  try {
    const supabase = await createServerSupabaseClient()
    let query = supabase
      .from('journal_posts')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })
    if (options?.featured) query = query.eq('is_featured', true)
    if (options?.limit) query = query.limit(options.limit)
    const { data } = await query
    return (data as JournalPost[]) || []
  } catch {
    return []
  }
}

export async function getJournalPostBySlug(slug: string): Promise<JournalPost | null> {
  if (!isReady()) return null
  try {
    const supabase = await createServerSupabaseClient()
    const { data } = await supabase
      .from('journal_posts')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .single()
    return (data as JournalPost) || null
  } catch {
    return null
  }
}

export async function getAllJournalPostsAdmin(): Promise<JournalPost[]> {
  if (!isReady() || !supabaseAdmin) return []
  try {
    const { data } = await supabaseAdmin
      .from('journal_posts')
      .select('*')
      .order('created_at', { ascending: false })
    return (data as JournalPost[]) || []
  } catch {
    return []
  }
}

export async function getJournalPostById(id: string): Promise<JournalPost | null> {
  if (!supabaseAdmin) return null
  try {
    const { data } = await supabaseAdmin
      .from('journal_posts')
      .select('*')
      .eq('id', id)
      .single()
    return (data as JournalPost) || null
  } catch {
    return null
  }
}

export async function createJournalPost(input: JournalInput): Promise<ApiResponse<JournalPost>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const slug = slugify(input.title)
    const { data, error } = await supabaseAdmin
      .from('journal_posts')
      .insert([{ ...input, slug }])
      .select()
      .single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    revalidatePath('/journal')
    return { data: data as JournalPost, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to create journal post', success: false }
  }
}

export async function updateJournalPost(id: string, input: Partial<JournalInput>): Promise<ApiResponse<JournalPost>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const updates: Record<string, unknown> = { ...input, updated_at: new Date().toISOString() }
    if (input.title) updates.slug = slugify(input.title)
    const { data, error } = await supabaseAdmin
      .from('journal_posts')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    revalidatePath('/journal')
    return { data: data as JournalPost, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to update journal post', success: false }
  }
}

export async function deleteJournalPost(id: string): Promise<ApiResponse<null>> {
  if (!supabaseAdmin) return { data: null, error: 'Supabase not configured', success: false }
  try {
    const { error } = await supabaseAdmin.from('journal_posts').delete().eq('id', id)
    if (error) return { data: null, error: error.message, success: false }
    revalidatePath('/')
    revalidatePath('/journal')
    return { data: null, error: null, success: true }
  } catch {
    return { data: null, error: 'Failed to delete journal post', success: false }
  }
}