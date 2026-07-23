import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { SignJWT } from 'jose'
import bcrypt from 'bcryptjs'
import { cookies } from 'next/headers'

const SECRET_KEY = new TextEncoder().encode(
  process.env.ADMIN_SECRET_KEY || 'fallback-secret-key'
)

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password required', success: false },
        { status: 400 }
      )
    }

    // Find admin user
    const { data: adminUser, error } = await supabaseAdmin
      .from('admin_users')
      .select('*')
      .eq('email', email.toLowerCase())
      .single()

    if (error || !adminUser) {
      return NextResponse.json(
        { error: 'Invalid credentials', success: false },
        { status: 401 }
      )
    }

    // Verify password
    const isValid = await bcrypt.compare(password, adminUser.password_hash)

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials', success: false },
        { status: 401 }
      )
    }

    // Generate token
    const token = await new SignJWT({ email: adminUser.email })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('24h')
      .sign(SECRET_KEY)

    // Set cookie
    const cookieStore = await cookies()
    cookieStore.set('stancy_admin_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24,
      path: '/',
    })

    return NextResponse.json(
      { success: true, error: null },
      { status: 200 }
    )
  } catch (err) {
    return NextResponse.json(
      { error: 'Internal server error', success: false },
      { status: 500 }
    )
  }
}