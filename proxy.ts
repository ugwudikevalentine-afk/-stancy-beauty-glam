import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

const SECRET_KEY = new TextEncoder().encode(
  process.env.ADMIN_SECRET_KEY || 'fallback-secret-key'
)

const COOKIE_NAME = 'stancy_admin_session'

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow login page always
  if (pathname === '/admin/login') {
    return NextResponse.next()
  }

  // Protect all admin routes
  if (pathname.startsWith('/admin')) {
    const token = request.cookies.get(COOKIE_NAME)?.value

    // No token — redirect to login
    if (!token) {
      return NextResponse.redirect(
        new URL('/admin/login', request.url)
      )
    }

    // Verify token
    try {
      await jwtVerify(token, SECRET_KEY)
      return NextResponse.next()
    } catch {
      // Invalid or expired token
      return NextResponse.redirect(
        new URL('/admin/login', request.url)
      )
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}