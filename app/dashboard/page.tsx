'use client'
import React, { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'loading') return

    if (!session) {
      router.push('/login')
      return
    }

    // Redirect to role-specific dashboard
    const roleRoutes: Record<string, string> = {
      'STUDENT': '/student/dashboard',
      'LECTURER': '/lecturer/dashboard',
      'FINANCE': '/finance/dashboard',
      'HEAD_OF_DEPARTMENT': '/hod/dashboard',
      'ADMIN': '/admin/dashboard'
    }

    const route = roleRoutes[session.user.role] || '/login'
    router.push(route)
  }, [session, status, router])

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
        <p className="text-gray-600">Redirecting...</p>
      </div>
    </div>
  )
}
