'use client'
import React, { useState, useEffect } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

interface Application {
  id: string
  programId: string
  program?: {
    title: string
    category: string
  }
  status: string
  submittedAt: string
}

export default function StudentDashboard() {
  const { data: session } = useSession()
  const [studentData, setStudentData] = useState<any>(null)
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user) {
      setStudentData(session.user)
      fetchApplications()
    }
  }, [session])

  const fetchApplications = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/applications/list')
      if (response.ok) {
        const data = await response.json()
        setApplications(data.applications || [])
      }
    } catch (error) {
      console.error('Failed to fetch applications:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-GB')
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      SUBMITTED: 'bg-blue-100 text-blue-800',
      REVIEWED: 'bg-yellow-100 text-yellow-800',
      ACCEPTED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
      PENDING: 'bg-gray-100 text-gray-800',
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Student Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome, {studentData?.name}!</p>
          {studentData?.eduBridgeId && (
            <p className="text-sm font-semibold text-blue-600 mt-1">
              EduBridge ID: <span className="bg-blue-50 px-3 py-1 rounded inline-block font-mono">{studentData.eduBridgeId}</span>
            </p>
          )}
        </div>
        <Button variant="outline" onClick={() => signOut({ callbackUrl: '/' })}>
          Sign Out
        </Button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">First Name</p>
                <p className="text-gray-800 font-semibold">{studentData?.firstName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Last Name</p>
                <p className="text-gray-800 font-semibold">{studentData?.lastName || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Email Address</p>
                <p className="text-gray-800 font-semibold">{studentData?.email || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Date of Birth</p>
                <p className="text-gray-800 font-semibold">{formatDate(studentData?.dateOfBirth)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Gender</p>
                <p className="text-gray-800 font-semibold">{studentData?.gender || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Nationality</p>
                <p className="text-gray-800 font-semibold">{studentData?.nationality || 'Not provided'}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-xs font-semibold text-gray-500 mb-1">Address</p>
                <p className="text-gray-800 font-semibold">{studentData?.address || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">City</p>
                <p className="text-gray-800 font-semibold">{studentData?.city || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Phone Number</p>
                <p className="text-gray-800 font-semibold">
                  {studentData?.countryCode || ''} {studentData?.phoneNumber || 'Not provided'}
                </p>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Academic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <p className="text-xs font-semibold text-gray-500 mb-1">Department</p>
                <p className="text-gray-800 font-semibold text-lg">{studentData?.department || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Account Created</p>
                <p className="text-gray-800 font-semibold">{formatDate(studentData?.createdAt)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 mb-1">Status</p>
                <span className="badge bg-green-100 text-green-700">Active</span>
              </div>
            </div>
          </div>

          {/* Applications Section */}
          <div className="card p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">My Applications</h2>
              <Link href="/protected/apply">
                <Button className="bg-green-600 hover:bg-green-700">
                  <span className="text-xl">+</span> New Application
                </Button>
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <p className="text-gray-600">Loading applications...</p>
              </div>
            ) : applications.length === 0 ? (
              <div className="bg-gray-50 p-8 rounded-lg text-center">
                <p className="text-gray-600 mb-4 text-lg">You haven't submitted any applications yet.</p>
                <p className="text-gray-500 mb-6">Start by exploring our programs and submitting your first application.</p>
                <Link href="/protected/apply">
                  <Button className="bg-blue-600 hover:bg-blue-700">Start First Application</Button>
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow bg-white"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg">{app.program?.title || 'Program'}</h3>
                        <p className="text-sm text-gray-600 mt-1">{app.program?.category || 'Category'}</p>
                      </div>
                      <span className={`badge px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ml-2 ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="border-t pt-3">
                      <p className="text-xs text-gray-500 mb-1">Application ID</p>
                      <p className="font-mono text-xs text-gray-700 bg-gray-50 p-2 rounded break-all">{app.id}</p>
                    </div>
                    <div className="mt-3 pt-3 border-t">
                      <p className="text-xs text-gray-500">Submitted on</p>
                      <p className="text-sm text-gray-700 font-semibold">{formatDate(app.submittedAt)}</p>
                    </div>
                    <div className="mt-4">
                      <Link href={`/student/applications/${app.id}`}>
                        <Button variant="outline" className="w-full text-sm">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Profile Summary Card */}
          <div className="card p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">👤</span> Profile Summary
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 font-semibold">Full Name</p>
                <p className="font-semibold text-gray-800">{studentData?.name || 'Not set'}</p>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs text-gray-500 font-semibold">Email</p>
                <p className="font-semibold text-gray-800 text-sm break-all">{studentData?.email || 'Not set'}</p>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs text-gray-500 font-semibold">Role</p>
                <span className="badge bg-blue-200 text-blue-800">{studentData?.role || 'STUDENT'}</span>
              </div>
              <div className="pt-2 border-t">
                <p className="text-xs text-gray-500 font-semibold">EduBridge ID</p>
                <p className="font-mono font-semibold text-green-600 text-sm bg-white px-2 py-1 rounded">
                  {studentData?.eduBridgeId || 'Not assigned'}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">⚡</span> Quick Actions
            </h3>
            <div className="space-y-2">
              <Link href="/protected/apply">
                <Button variant="ghost" className="w-full justify-start hover:bg-blue-50">
                  📋 New Application
                </Button>
              </Link>
              <Link href="/programs">
                <Button variant="ghost" className="w-full justify-start hover:bg-blue-50">
                  🔍 Browse Programs
                </Button>
              </Link>
              <Button variant="ghost" className="w-full justify-start hover:bg-blue-50">
                📧 Messages
              </Button>
              <Button variant="ghost" className="w-full justify-start hover:bg-blue-50">
                ⚙️ Account Settings
              </Button>
            </div>
          </div>

          {/* Statistics */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-3 border-b">
                <span className="text-sm text-gray-600">Applications</span>
                <span className="font-bold text-lg text-blue-600">{applications.length}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b">
                <span className="text-sm text-gray-600">Accepted</span>
                <span className="font-bold text-lg text-green-600">{applications.filter(a => a.status === 'ACCEPTED').length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">In Review</span>
                <span className="font-bold text-lg text-yellow-600">{applications.filter(a => a.status === 'REVIEWED' || a.status === 'SUBMITTED').length}</span>
              </div>
            </div>
          </div>

          {/* Support Card */}
          <div className="card p-6 bg-purple-50 border-purple-200">
            <h3 className="font-bold text-gray-800 mb-2 flex items-center">
              <span className="text-2xl mr-2">❓</span> Need Help?
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Have questions about applications or your account?
            </p>
            <Button variant="outline" className="w-full text-sm">
              📧 Contact Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
