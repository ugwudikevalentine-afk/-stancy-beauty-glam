'use server'

import { supabaseAdmin } from '@/lib/supabase/admin'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { SignJWT, jwtVerify } from 'jose'
import bcrypt from 'bcryptjs'
import type { FormState } from '@/types'

const SECRET_KEY = new TextEncoder().encode(
  process.env.ADMIN_SECRET_KEY || 'fallback-secret-key'
)

const COOKIE_NAME = 'stancy_admin_session'
const COOKIE_MAX_AGE = 60 * 60 * 24

async function signToken(payload: { email: string }): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(SECRET_KEY)
}

export async function verifyToken(token: string): Promise<{ email: string } | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY)
    return payload as { email: string }
  } catch {
    return null
  }
}

export async function loginAdmin(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return {
      success: false,
      error: 'Email and password are required',
      message: null,
    }
  }

  if (!supabaseAdmin) {
    return {
      success: false,
      error: 'Server configuration error',
      message: null,
    }
  }

  try {
    const searchEmail = email.toLowerCase().trim()

    const { data: adminUser, error } = await supabaseAdmin
      .from('admin_users')
      .select('*')
      .eq('email', searchEmail)
      .single()

    if (error || !adminUser) {
      return {
        success: false,
        error: 'Invalid email or password',
        message: null,
      }
    }

    const passwordMatch = await bcrypt.compare(password, adminUser.password_hash)

    if (!passwordMatch) {
      return {
        success: false,
        error: 'Invalid email or password',
        message: null,
      }
    }

    const token = await signToken({ email: adminUser.email })

    const cookieStore = await cookies()
    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: COOKIE_MAX_AGE,
      path: '/',
    })

    redirect('/admin')
  } catch (err) {
    if ((err as Error).message === 'NEXT_REDIRECT') {
      throw err
    }
    return {
      success: false,
      error: 'Something went wrong. Please try again.',
      message: null,
    }
  }
}

export async function logoutAdmin(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
  redirect('/admin/login')
}

export async function validateSession(): Promise<boolean> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(COOKIE_NAME)?.value
    if (!token) return false
    const payload = await verifyToken(token)
    return payload !== null
  } catch {
    return false
  }
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}