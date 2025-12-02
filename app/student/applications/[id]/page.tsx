'use client'
import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function StudentApplicationPage({ params }: { params: { id: string } }) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [application, setApplication] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState<any>({})

  useEffect(() => {
    if (status === 'loading') return
    if (status === 'unauthenticated') router.push('/login')
    fetchApp()
  }, [status, params.id])

  const fetchApp = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/applications/${params.id}`)
      if (!res.ok) throw new Error('Failed')
      const data = await res.json()
      setApplication(data)
      setForm({
        personalInfo: JSON.parse(data.personalInfo || '{}'),
        academicInfo: JSON.parse(data.academicInfo || '{}'),
        intakeDate: data.intakeDate ? new Date(data.intakeDate).toISOString().split('T')[0] : ''
      })
    } catch (e) {
      console.error(e)
      setApplication(null)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Delete this application? This cannot be undone.')) return
    const res = await fetch(`/api/applications/${params.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'delete' }) })
    if (res.ok) {
      alert('Deleted')
      router.push('/student/dashboard')
    } else {
      alert('Failed to delete')
    }
  }

  const handleCancel = async () => {
    if (!confirm('Cancel this application?')) return
    const res = await fetch(`/api/applications/${params.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'cancel' }) })
    if (res.ok) {
      alert('Cancelled')
      fetchApp()
    } else {
      alert('Failed to cancel')
    }
  }

  const handleEditSave = async () => {
    const res = await fetch(`/api/applications/${params.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'edit', personalInfo: form.personalInfo, academicInfo: form.academicInfo, intakeDate: form.intakeDate }) })
    if (res.ok) {
      alert('Saved')
      setEditing(false)
      fetchApp()
    } else {
      alert('Save failed')
    }
  }

  if (loading) return <div className="p-8">Loading...</div>
  if (!application) return <div className="p-8">Application not found</div>

  const personal = JSON.parse(application.personalInfo || '{}')
  const academic = JSON.parse(application.academicInfo || '{}')

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Application Details</h1>
        <div className="flex items-center gap-2">
          <Button onClick={() => router.push('/student/dashboard')}>Back</Button>
        </div>
      </div>

      <div className="card p-6 mb-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold">{application.program?.title || application.programId}</h2>
            <p className="text-sm text-gray-600">Intake: {new Date(application.intakeDate).toLocaleDateString()}</p>
          </div>
          <div>
            <span className="badge bg-blue-100 text-blue-800">{application.status}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-bold mb-3">Personal Information</h3>
          {editing ? (
            <div>
              <label className="block text-sm">Phone</label>
              <input className="input w-full mb-2" value={form.personalInfo?.phoneNumber || ''} onChange={e => setForm({...form, personalInfo: {...form.personalInfo, phoneNumber: e.target.value}})} />
              <label className="block text-sm">Address</label>
              <input className="input w-full mb-2" value={form.personalInfo?.address || ''} onChange={e => setForm({...form, personalInfo: {...form.personalInfo, address: e.target.value}})} />
              <label className="block text-sm">City</label>
              <input className="input w-full mb-2" value={form.personalInfo?.city || ''} onChange={e => setForm({...form, personalInfo: {...form.personalInfo, city: e.target.value}})} />
              <div className="flex gap-2 mt-3">
                <Button onClick={handleEditSave}>Save</Button>
                <Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-sm"><strong>Name:</strong> {application.firstName} {application.lastName}</p>
              <p className="text-sm"><strong>Date of Birth:</strong> {new Date(personal.dateOfBirth).toLocaleDateString()}</p>
              <p className="text-sm"><strong>Phone:</strong> {personal.phoneNumber}</p>
              <p className="text-sm"><strong>Address:</strong> {personal.address}</p>
              <p className="text-sm"><strong>City:</strong> {personal.city}</p>
              <div className="flex gap-2 mt-3">
                <Button onClick={() => setEditing(true)}>Edit</Button>
                <Button variant="outline" onClick={handleCancel}>Cancel Application</Button>
                <Button variant="destructive" onClick={handleDelete}>Delete</Button>
              </div>
            </div>
          )}
        </div>

        <div className="card p-6">
          <h3 className="font-bold mb-3">Academic Information</h3>
          {editing ? (
            <div>
              <label className="block text-sm">Highest Qualification</label>
              <input className="input w-full mb-2" value={form.academicInfo?.highestQualification || ''} onChange={e => setForm({...form, academicInfo: {...form.academicInfo, highestQualification: e.target.value}})} />
              <label className="block text-sm">Institution</label>
              <input className="input w-full mb-2" value={form.academicInfo?.institutionName || ''} onChange={e => setForm({...form, academicInfo: {...form.academicInfo, institutionName: e.target.value}})} />
              <label className="block text-sm">Graduation Year</label>
              <input className="input w-full mb-2" value={form.academicInfo?.graduationYear || ''} onChange={e => setForm({...form, academicInfo: {...form.academicInfo, graduationYear: e.target.value}})} />
            </div>
          ) : (
            <div>
              <p className="text-sm"><strong>Highest Qualification:</strong> {academic.highestQualification}</p>
              <p className="text-sm"><strong>Institution:</strong> {academic.institutionName}</p>
              <p className="text-sm"><strong>Graduation Year:</strong> {academic.graduationYear}</p>
              <p className="text-sm"><strong>GPA:</strong> {academic.gpa}</p>
            </div>
          )}
        </div>
      </div>

      {application.documents && application.documents.length > 0 && (
        <div className="card p-6 mt-6">
          <h3 className="font-bold mb-3">Documents</h3>
          <ul className="space-y-2">
            {application.documents.map((d:any,i:number) => (
              <li key={i} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{d.type}</p>
                  <p className="text-sm text-gray-600">{d.fileName}</p>
                </div>
                <a className="text-blue-600" href={d.fileUrl} target="_blank">View</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
