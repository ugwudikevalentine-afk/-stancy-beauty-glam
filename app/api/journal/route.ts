import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit')
    const featured = searchParams.get('featured')

    const supabase = await createServerSupabaseClient()

    let query = supabase
      .from('journal_posts')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true })

    if (featured === 'true') {
      query = query.eq('is_featured', true)
    }

    if (limit) {
      query = query.limit(parseInt(limit))
    }

    const { data, error } = await query

    if (error) {
      return NextResponse.json(
        { data: null, error: error.message, success: false },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { data, error: null, success: true },
      {
        status: 200,
        headers: {
          'Cache-Control': 's-maxage=300, stale-while-revalidate',
        },
      }
    )
  } catch (err) {
    return NextResponse.json(
      { data: null, error: 'Internal server error', success: false },
      { status: 500 }
    )
  }
}