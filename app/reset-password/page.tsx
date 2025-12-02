'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const SECURITY_QUESTIONS = [
  'What was the name of your primary school?',
  'What is your mother\'s maiden name?',
  'What was the name of your first pet?',
  'How old were you when you got your first boyfriend/girlfriend?',
  'What is your favorite book?',
  'What city were you born in?',
  'What is your favorite color?',
  'What was your first car?'
]

type Step = 'email' | 'questions' | 'reset' | 'success'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('email')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [userSecurityQuestions, setUserSecurityQuestions] = useState<{
    question1: string
    question2: string
    question3: string
  }>({
    question1: '',
    question2: '',
    question3: ''
  })

  const [securityAnswers, setSecurityAnswers] = useState({
    answer1: '',
    answer2: '',
    answer3: ''
  })

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  // Step 1: Verify email
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/reset-password/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Email not found')
        return
      }

      setUserSecurityQuestions({
        question1: data.securityQuestion1,
        question2: data.securityQuestion2,
        question3: data.securityQuestion3
      })
      setStep('questions')
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Step 2: Verify security answers
  const handleSecurityAnswersSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/reset-password/verify-answers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          answers: {
            answer1: securityAnswers.answer1.toLowerCase().trim(),
            answer2: securityAnswers.answer2.toLowerCase().trim(),
            answer3: securityAnswers.answer3.toLowerCase().trim()
          }
        })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Incorrect answers. Please try again.')
        return
      }

      setStep('reset')
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  // Step 3: Reset password
  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!newPassword || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    if (!/(?=.*[a-z])/.test(newPassword)) {
      setError('Password must contain lowercase letters')
      return
    }

    if (!/(?=.*[A-Z])/.test(newPassword)) {
      setError('Password must contain uppercase letters')
      return
    }

    if (!/(?=.*\d)/.test(newPassword)) {
      setError('Password must contain numbers')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/reset-password/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          newPassword
        })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Failed to reset password')
        return
      }

      setStep('success')
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Reset Password</h1>
          <p className="text-gray-600 mb-6">Recover your account using security questions</p>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Step 1: Email */}
          {step === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="input w-full"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? 'Verifying...' : 'Continue'}
              </Button>
            </form>
          )}

          {/* Step 2: Security Questions */}
          {step === 'questions' && (
            <form onSubmit={handleSecurityAnswersSubmit} className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">Please answer your security questions:</p>
              
              {[1, 2, 3].map((num) => (
                <div key={num}>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {userSecurityQuestions[`question${num}` as keyof typeof userSecurityQuestions]}
                  </label>
                  <input
                    type="text"
                    value={securityAnswers[`answer${num}` as keyof typeof securityAnswers]}
                    onChange={(e) => setSecurityAnswers(prev => ({
                      ...prev,
                      [`answer${num}`]: e.target.value
                    }))}
                    placeholder="Your answer"
                    className="input w-full"
                    required
                  />
                </div>
              ))}
              
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? 'Verifying...' : 'Verify Answers'}
              </Button>
              
              <button
                type="button"
                onClick={() => {
                  setStep('email')
                  setError('')
                  setSecurityAnswers({ answer1: '', answer2: '', answer3: '' })
                }}
                className="text-blue-600 hover:underline text-sm w-full"
              >
                Use different email
              </button>
            </form>
          )}

          {/* Step 3: Reset Password */}
          {step === 'reset' && (
            <form onSubmit={handlePasswordReset} className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">Create a new password:</p>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">New Password *</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 8 characters with uppercase, lowercase, and numbers"
                    className="input w-full pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-4.753 4.753m4.753-4.753L3.596 3.039m15.108 15.108l4.752 4.752M9.172 9.172L21 21" />
                      </svg>
                    )}
                  </button>
                </div>
                <div className="mt-2 text-xs space-y-1">
                  <p className={newPassword.length >= 8 ? 'text-green-600' : 'text-gray-500'}>✓ At least 8 characters</p>
                  <p className={/(?=.*[a-z])/.test(newPassword) ? 'text-green-600' : 'text-gray-500'}>✓ Lowercase letters</p>
                  <p className={/(?=.*[A-Z])/.test(newPassword) ? 'text-green-600' : 'text-gray-500'}>✓ Uppercase letters</p>
                  <p className={/(?=.*\d)/.test(newPassword) ? 'text-green-600' : 'text-gray-500'}>✓ Numbers</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password *</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="input w-full pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-4.753 4.753m4.753-4.753L3.596 3.039m15.108 15.108l4.752 4.752M9.172 9.172L21 21" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? 'Resetting...' : 'Reset Password'}
              </Button>
            </form>
          )}

          {/* Success */}
          {step === 'success' && (
            <div className="text-center space-y-4">
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg">
                Password reset successfully!
              </div>
              <p className="text-gray-600">You can now sign in with your new password.</p>
              <Button
                onClick={() => router.push('/login')}
                className="w-full"
              >
                Go to Login
              </Button>
            </div>
          )}

          <p className="text-center text-gray-600 mt-6">
            Remember your password?{' '}
            <Link href="/login" className="text-blue-600 hover:underline font-semibold">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
