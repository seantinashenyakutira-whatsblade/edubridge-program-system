'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

type LoginType = 'student' | 'staff' | 'admin'

export default function LoginPage() {
  const router = useRouter()
  const [loginType, setLoginType] = useState<LoginType>('student')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      let credentialsProvider = 'credentials'
      let loginData: any = { password, redirect: false }

      if (loginType === 'student') {
        credentialsProvider = 'email-password'
        loginData.identifier = identifier
      } else if (loginType === 'staff' || loginType === 'admin') {
        credentialsProvider = 'edubridge-id'
        loginData.identifier = identifier
      }

      const result = await signIn(credentialsProvider, loginData)

      if (result?.error) {
        setError(result.error || 'Invalid credentials. Please try again.')
        return
      }

      if (result?.ok) {
        // Redirect based on login type
        if (loginType === 'admin') {
          router.push('/admin/dashboard')
        } else if (loginType === 'staff') {
          router.push('/staff/dashboard')
        } else {
          router.push('/dashboard')
        }
      }
    } catch (err) {
      console.error(err)
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to EduBridge</h1>
          <p className="text-gray-600 mb-6">Sign in to your account</p>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Login Type Selector */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            <button
              type="button"
              onClick={() => {
                setLoginType('student')
                setIdentifier('')
                setPassword('')
                setError('')
              }}
              className={`py-2 px-3 rounded-lg font-medium text-sm transition ${
                loginType === 'student'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginType('staff')
                setIdentifier('')
                setPassword('')
                setError('')
              }}
              className={`py-2 px-3 rounded-lg font-medium text-sm transition ${
                loginType === 'staff'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Staff
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginType('admin')
                setIdentifier('')
                setPassword('')
                setError('')
              }}
              className={`py-2 px-3 rounded-lg font-medium text-sm transition ${
                loginType === 'admin'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Admin
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {loginType === 'student'
                  ? 'Email Address'
                  : loginType === 'admin'
                  ? 'Username or EduBridge ID'
                  : 'EduBridge ID'}
              </label>
              <input
                type={loginType === 'student' ? 'email' : 'text'}
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={
                  loginType === 'student'
                    ? 'your@email.com'
                    : loginType === 'admin'
                    ? 'Administrator or edu123456'
                    : 'edu123456'
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                disabled={isLoading}
              />
              {loginType === 'student' && (
                <p className="text-xs text-gray-500 mt-1">Use your registered email address</p>
              )}
              {loginType === 'admin' && (
                <p className="text-xs text-gray-500 mt-1">Use "Administrator" or your admin edu ID</p>
              )}
              {loginType === 'staff' && (
                <p className="text-xs text-gray-500 mt-1">Format: edu followed by 6 digits (e.g., edu123456)</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>

            {loginType === 'student' && (
              <div className="text-center">
                <Link href="/reset-password" className="text-sm text-blue-600 hover:underline">
                  Forgot your password?
                </Link>
              </div>
            )}
          </form>

          <hr className="my-6" />

          <p className="text-center text-gray-600 text-sm">
            {loginType === 'student' ? (
              <>
                Don't have an account?{' '}
                <Link href="/signup" className="text-blue-600 hover:underline font-semibold">
                  Sign up as a student
                </Link>
              </>
            ) : (
              <>
                Contact admin to create an account
              </>
            )}
          </p>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-3">Quick Reference</h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p>
              <strong>Student:</strong> Login with your registered email address
            </p>
            <p>
              <strong>Staff/Lecturer:</strong> Login with your EduBridge ID (format: edu######)
            </p>
            <p>
              <strong>Admin:</strong> Use username "Administrator" or your admin EduBridge ID
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
