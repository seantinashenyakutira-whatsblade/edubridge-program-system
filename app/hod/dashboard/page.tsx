'use client'
import React, { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/Button'

export default function HODDashboard() {
  const { data: session } = useSession()
  const [applications, setApplications] = useState([
    {
      id: '1',
      studentName: 'Ahmed Hassan',
      program: 'Bachelor of Science in Computer Science',
      status: 'SUBMITTED',
      submittedDate: 'Dec 1, 2024'
    },
    {
      id: '2',
      studentName: 'Fatima Ali',
      program: 'Master of Business Administration',
      status: 'UNDER_REVIEW',
      submittedDate: 'Nov 28, 2024'
    },
    {
      id: '3',
      studentName: 'Mohamed Karim',
      program: 'Bachelor of Arts in Psychology',
      status: 'SUBMITTED',
      submittedDate: 'Nov 25, 2024'
    }
  ])
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleApplicationStatus = async (applicationId: string, newStatus: string) => {
    setLoadingId(applicationId)
    try {
      const response = await fetch(`/api/applications/${applicationId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })

      if (response.ok) {
        setApplications(applications.map(app =>
          app.id === applicationId ? { ...app, status: newStatus } : app
        ))
      }
    } catch (error) {
      console.error('Failed to update application:', error)
    } finally {
      setLoadingId(null)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Department Head Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome, Prof. {session?.user?.name}!</p>
        </div>
        <Button variant="outline" onClick={() => signOut({ callbackUrl: '/' })}>
          Sign Out
        </Button>
      </div>

      {/* Department Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="text-4xl font-bold text-blue-600 mb-2">8</div>
          <p className="text-gray-600">Faculty Members</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-green-600 mb-2">512</div>
          <p className="text-gray-600">Active Students</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-purple-600 mb-2">24</div>
          <p className="text-gray-600">Courses Offered</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-orange-600 mb-2">18</div>
          <p className="text-gray-600">Program Applications</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Application Review */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Application Review</h2>
            <div className="space-y-3">
              {applications.map(app => (
                <div key={app.id} className="border border-gray-200 p-4 rounded-lg hover:bg-gray-50 transition">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold text-gray-800">{app.studentName}</p>
                      <p className="text-sm text-gray-600">{app.program}</p>
                      <p className="text-xs text-gray-500">Submitted: {app.submittedDate}</p>
                    </div>
                    <span className={`badge text-xs ${
                      app.status === 'ACCEPTED' ? 'bg-green-100 text-green-700' :
                      app.status === 'UNDER_REVIEW' ? 'bg-blue-100 text-blue-700' :
                      app.status === 'REJECTED' ? 'bg-red-100 text-red-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {app.status === 'UNDER_REVIEW' ? 'Under Review' : app.status}
                    </span>
                  </div>
                  
                  {app.status !== 'ACCEPTED' && app.status !== 'REJECTED' && (
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => handleApplicationStatus(app.id, 'ACCEPTED')}
                        disabled={loadingId === app.id}
                      >
                        {loadingId === app.id ? 'Processing...' : '✓ Accept'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleApplicationStatus(app.id, 'REJECTED')}
                        disabled={loadingId === app.id}
                      >
                        {loadingId === app.id ? 'Processing...' : '✗ Reject'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleApplicationStatus(app.id, 'UNDER_REVIEW')}
                        disabled={loadingId === app.id}
                      >
                        Review
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Department Operations */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Department Operations</h2>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                📊 View Department Analytics
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                👥 Manage Faculty
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                📚 Course Management
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                📋 Student Records
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                📜 Generate Reports
              </Button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Profile Card */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Your Profile</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="font-semibold text-gray-800">{session?.user?.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Department</p>
                <p className="font-semibold text-blue-600">Computer Science</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-semibold text-gray-800">{session?.user?.email}</p>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Notifications */}
          <div className="card p-6 bg-yellow-50 border-yellow-200">
            <h3 className="font-bold text-gray-800 mb-2">Pending Reviews</h3>
            <p className="text-sm text-gray-600 mb-4">
              You have 18 program applications pending review from faculty members.
            </p>
            <Button variant="outline" className="w-full">
              Review Applications
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
