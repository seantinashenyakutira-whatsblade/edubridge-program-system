'use client'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

interface ApplicationDetail {
  id: string
  studentEmail: string
  firstName: string
  lastName: string
  programTitle: string
  intakeDate: string
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'ACCEPTED' | 'REJECTED' | 'WAITLISTED'
  personalInfo: {
    dateOfBirth: string
    gender: string
    nationality: string
    phoneNumber: string
    address: string
    city: string
  }
  academicInfo: {
    highestQualification: string
    institutionName: string
    graduationYear: string
    gpa: string
  }
  documents: { type: string; fileName: string; fileUrl?: string }[]
  submittedAt: string
  updatedAt: string
}

export default function ApplicationDetailPage({ params }: { params: { id: string } }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [application, setApplication] = useState<ApplicationDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isUpdating, setIsUpdating] = useState(false)
  const [newStatus, setNewStatus] = useState('')

  useEffect(() => {
    if (status === 'loading') return

    if (status === 'unauthenticated') {
      router.push('/admin/login')
      return
    }

    if (session?.user?.role !== 'ADMIN') {
      router.push('/unauthorized')
      return
    }

    fetchApplication()
  }, [status, session, router, params.id])

  const fetchApplication = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`/api/admin/applications/${params.id}`)
      if (!response.ok) throw new Error('Failed to fetch')

      const data = await response.json()
      setApplication(data.application)
      setNewStatus(data.application.status)
    } catch (error) {
      console.error('Error fetching application:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleStatusUpdate = async () => {
    if (!application || newStatus === application.status) return

    try {
      setIsUpdating(true)
      const response = await fetch(`/api/admin/applications/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      })

      if (!response.ok) throw new Error('Failed to update')

      const data = await response.json()
      setApplication(data.application)
      alert('Application status updated successfully!')
    } catch (error) {
      console.error('Error updating application:', error)
      alert('Failed to update application status')
    } finally {
      setIsUpdating(false)
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'SUBMITTED':
        return 'bg-blue-100 text-blue-800'
      case 'UNDER_REVIEW':
        return 'bg-yellow-100 text-yellow-800'
      case 'ACCEPTED':
        return 'bg-green-100 text-green-800'
      case 'REJECTED':
        return 'bg-red-100 text-red-800'
      case 'WAITLISTED':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return dateString
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading application...</p>
      </div>
    )
  }

  if (!application) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">Application not found</p>
          <Link href="/admin/applications">
            <Button>Back to Applications</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Application Details</h1>
              <p className="text-sm text-gray-600">ID: {application.id}</p>
            </div>
            <Link href="/admin/applications">
              <Button variant="outline">Back to Applications</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Status Update Card */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Update Application Status</h2>
            <div className="flex items-end gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Current Status</label>
                <span className={`px-4 py-2 rounded-lg text-sm font-semibold inline-block ${getStatusBadgeColor(application.status)}`}>
                  {application.status}
                </span>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Change To</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="input w-full"
                >
                  <option value="SUBMITTED">Submitted</option>
                  <option value="UNDER_REVIEW">Under Review</option>
                  <option value="ACCEPTED">Accepted</option>
                  <option value="REJECTED">Rejected</option>
                  <option value="WAITLISTED">Waitlisted</option>
                </select>
              </div>
              <Button
                onClick={handleStatusUpdate}
                disabled={isUpdating || newStatus === application.status}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isUpdating ? 'Updating...' : 'Update'}
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="flex items-center gap-3 flex-wrap">
              <Button
                onClick={() => {
                  setNewStatus('ACCEPTED')
                  setTimeout(() => handleStatusUpdate(), 0)
                }}
                disabled={isUpdating || application.status === 'ACCEPTED'}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                {isUpdating ? 'Processing...' : 'Accept'}
              </Button>
              <Button
                onClick={() => {
                  setNewStatus('REJECTED')
                  setTimeout(() => handleStatusUpdate(), 0)
                }}
                disabled={isUpdating || application.status === 'REJECTED'}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isUpdating ? 'Processing...' : 'Reject'}
              </Button>
              <Button
                onClick={() => {
                  setNewStatus('UNDER_REVIEW')
                  setTimeout(() => handleStatusUpdate(), 0)
                }}
                disabled={isUpdating || application.status === 'UNDER_REVIEW'}
                variant="outline"
              >
                Move to Review
              </Button>
            </div>
          </div>

          {/* Student Information */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Student Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Name</p>
                <p className="text-lg font-semibold text-gray-900">{application.firstName} {application.lastName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Email</p>
                <p className="text-lg text-gray-900">{application.studentEmail}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Date of Birth</p>
                <p className="text-lg text-gray-900">{formatDate(application.personalInfo.dateOfBirth)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Gender</p>
                <p className="text-lg text-gray-900">{application.personalInfo.gender}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Nationality</p>
                <p className="text-lg text-gray-900">{application.personalInfo.nationality}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Phone</p>
                <p className="text-lg text-gray-900">{application.personalInfo.phoneNumber}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Address</p>
                <p className="text-lg text-gray-900">{application.personalInfo.address}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">City</p>
                <p className="text-lg text-gray-900">{application.personalInfo.city}</p>
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Academic Background</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Highest Qualification</p>
                <p className="text-lg font-semibold text-gray-900">{application.academicInfo.highestQualification}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Institution</p>
                <p className="text-lg text-gray-900">{application.academicInfo.institutionName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Graduation Year</p>
                <p className="text-lg text-gray-900">{application.academicInfo.graduationYear}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">GPA</p>
                <p className="text-lg text-gray-900">{application.academicInfo.gpa}</p>
              </div>
            </div>
          </div>

          {/* Application Details */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Application Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Program</p>
                <p className="text-lg font-semibold text-gray-900">{application.programTitle}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Intake Date</p>
                <p className="text-lg text-gray-900">{formatDate(application.intakeDate)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Submitted</p>
                <p className="text-lg text-gray-900">{formatDate(application.submittedAt)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 uppercase font-semibold">Last Updated</p>
                <p className="text-lg text-gray-900">{formatDate(application.updatedAt)}</p>
              </div>
            </div>
          </div>

          {/* Documents */}
          {application.documents?.length > 0 && (
            <div className="card p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Submitted Documents</h2>
              <div className="space-y-2">
                {(application.documents || []).map((doc, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M8 16.5a1 1 0 11-2 0 1 1 0 012 0zM15 7a.75.75 0 01.78.684l.028.217v.5c0 .414-.336.75-.75.75h-11a.75.75 0 01-.75-.75v-.5a.75.75 0 01.682-.75h11.04zM4 10.75a1 1 0 100 2 1 1 0 000-2zM16 10.75a1 1 0 100 2 1 1 0 000-2zM10.25.75h-8.5A1.75 1.75 0 000 2.5v15A1.75 1.75 0 001.75 19h16.5A1.75 1.75 0 0020 17.25v-15A1.75 1.75 0 0018.25.75h-1.5A1.75 1.75 0 0015 2.5v.5h-4v-.5A1.75 1.75 0 0010.25.75z" />
                    </svg>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{doc.type}</p>
                      <p className="text-sm text-gray-600">{doc.fileName}</p>
                    </div>
                    {doc.fileUrl ? (
                      <div>
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm"
                        >
                          Download
                        </a>
                      </div>
                    ) : (
                      <div>
                        <span className="text-sm text-gray-500">No file URL</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
