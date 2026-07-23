import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createServerSupabaseClient()

    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      return NextResponse.json(
        { data: null, error: 'Product not found', success: false },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { data, error: null, success: true },
      { status: 200 }
    )
  } catch (err) {
    return NextResponse.json(
      { data: null, error: 'Internal server error', success: false },
      { status: 500 }
    )
  }
}