import { withAuth } from 'next-auth/middleware'
import { NextResponse } from 'next/server'

export const middleware = withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const pathname = req.nextUrl.pathname

    // Role-based route protection
    const roleRoutes: Record<string, string[]> = {
      '/admin': ['ADMIN'],
      '/lecturer': ['LECTURER', 'ADMIN'],
      '/finance': ['FINANCE', 'ADMIN'],
      '/hod': ['HEAD_OF_DEPARTMENT', 'ADMIN'],
      '/student': ['STUDENT', 'ADMIN'],
      '/dashboard': ['STUDENT', 'LECTURER', 'FINANCE', 'HEAD_OF_DEPARTMENT', 'ADMIN']
    }

    // Check if current route requires specific roles
    for (const [route, allowedRoles] of Object.entries(roleRoutes)) {
      if (pathname.startsWith(route)) {
        if (!token || !allowedRoles.includes(token.role as string)) {
          return NextResponse.redirect(new URL('/unauthorized', req.url))
        }
      }
    }

    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token
    }
  }
)

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/lecturer/:path*',
    '/finance/:path*',
    '/hod/:path*',
    '/student/:path*',
    '/protected/:path*'
  ]
}
