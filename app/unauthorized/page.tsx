'use client'
import React from 'react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { useSession } from 'next-auth/react'

export default function UnauthorizedPage() {
  const { data: session } = useSession()

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-4">🔒</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Access Denied</h1>
        <p className="text-gray-600 mb-6">
          You don't have permission to access this page. Your current role is <span className="font-semibold text-blue-600">{session?.user?.role}</span>.
        </p>
        
        <div className="space-y-3">
          <Link href="/dashboard" className="block">
            <Button className="w-full">Go to Dashboard</Button>
          </Link>
          <Link href="/" className="block">
            <Button variant="outline" className="w-full">Back to Home</Button>
          </Link>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600">
            If you believe you should have access to this resource, please contact your administrator.
          </p>
        </div>
      </div>
    </div>
  )
}
