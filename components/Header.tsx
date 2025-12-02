'use client'
import React from 'react'
import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { Button } from './ui/Button'

export default function Header() {
  const { data: session, status } = useSession()
  const isAuthenticated = status === 'authenticated'

  return (
    <header className="w-full bg-blue-600 text-white shadow-lg">
      <div className="mx-auto max-w-6xl px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="EduBridge" className="w-10 h-10" />
          <h1 className="text-2xl font-bold">EduBridge</h1>
        </div>
        <nav className="flex gap-6 items-center">
          <Link href="/" className="hover:text-blue-200 transition">Home</Link>
          <Link href="/programs" className="hover:text-blue-200 transition">Programs</Link>
          
          {!isAuthenticated && (
            <>
              <Link href="/signup" className="hover:text-blue-200 transition">Sign Up</Link>
              <Link href="/login" className="hover:text-blue-200 transition">Sign In</Link>
            </>
          )}
          
          {isAuthenticated && (
            <>
              <Link href="/dashboard" className="hover:text-blue-200 transition">Dashboard</Link>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded transition text-sm font-medium"
              >
                Sign Out
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
