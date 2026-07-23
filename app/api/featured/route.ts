import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const limit = searchParams.get('limit') || '8'

    const supabase = await createServerSupabaseClient()

    let query = supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .eq('is_featured', true)
      .order('sort_order', { ascending: true })
      .limit(parseInt(limit))

    if (type) {
      query = query.eq('collection_type', type)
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
          'Cache-Control': 's-maxage=60, stale-while-revalidate',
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