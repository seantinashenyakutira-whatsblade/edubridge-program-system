'use client'
import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import { getAvailableIntakes, formatIntakeDate } from '@/lib/utils/intakes'
import { courses } from '@/lib/data/courses'

type ApplicationStep = 1 | 2 | 3 | 4 | 5

interface ApplicationFormData {
  // Personal Info (Step 1)
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: string
  nationality: string
  phoneNumber: string
  address: string
  city: string
  
  // Academic Background (Step 2)
  highestQualification: string
  institutionName: string
  graduationYear: string
  gpa: string
  
  // Program + Intake (Step 3)
  programId: string
  intakeDate: string
  
  // Documents (Step 4)
  documents: { type: string; file?: File }[]
  
  // Review (Step 5)
  agreeTerms: boolean
}

export default function ApplicationFormPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<ApplicationStep>(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  const [formData, setFormData] = useState<ApplicationFormData>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    nationality: '',
    phoneNumber: '',
    address: '',
    city: '',
    highestQualification: '',
    institutionName: '',
    graduationYear: '',
    gpa: '',
    programId: '',
    intakeDate: '',
    documents: [
      { type: 'Grade 12 / O-Level / IGCSE Certificate' },
      { type: 'Grade 12 / O-Level / IGCSE Results' },
      { type: 'Passport' },
      { type: 'Passport Photo' }
    ],
    agreeTerms: false
  })

  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [selectedProgramRequirements, setSelectedProgramRequirements] = useState<string | null>(null)

  useEffect(() => {
    const pid = formData.programId
    if (!pid) {
      setSelectedProgramRequirements(null)
      return
    }

    let mounted = true
    ;(async () => {
      try {
        const res = await fetch(`/api/programs/${pid}`)
        if (!res.ok) return
        const data = await res.json()
        if (!mounted) return
        setSelectedProgramRequirements(data.program?.requirements || null)
      } catch (e) {
        console.error('Failed to fetch program requirements', e)
      }
    })()

    return () => { mounted = false }
  }, [formData.programId])

  const intakes = getAvailableIntakes()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    if (formErrors[name]) {
      setFormErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleFileChange = (index: number, file: File) => {
    setFormData(prev => {
      const newDocuments = [...prev.documents]
      newDocuments[index] = { ...newDocuments[index], file }
      return { ...prev, documents: newDocuments }
    })
  }

  const validateStep = (step: ApplicationStep): boolean => {
    const errors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!formData.firstName.trim()) errors.firstName = 'First name is required'
        if (!formData.lastName.trim()) errors.lastName = 'Last name is required'
        if (!formData.dateOfBirth) errors.dateOfBirth = 'Date of birth is required'
        if (!formData.gender) errors.gender = 'Gender is required'
        if (!formData.nationality.trim()) errors.nationality = 'Nationality is required'
        if (!formData.phoneNumber.trim()) errors.phoneNumber = 'Phone number is required'
        if (!formData.address.trim()) errors.address = 'Address is required'
        if (!formData.city.trim()) errors.city = 'City is required'
        break
      case 2:
        if (!formData.highestQualification) errors.highestQualification = 'Highest qualification is required'
        if (!formData.institutionName.trim()) errors.institutionName = 'Institution name is required'
        if (!formData.graduationYear) errors.graduationYear = 'Graduation year is required'
        if (!formData.gpa) errors.gpa = 'GPA is required'
        break
      case 3:
        if (!formData.programId) errors.programId = 'Program selection is required'
        if (!formData.intakeDate) errors.intakeDate = 'Intake date is required'
        break
      case 4:
        const uploadedDocs = formData.documents.filter(d => d.file).length
        if (uploadedDocs === 0) errors.documents = 'At least one document is required'
        break
      case 5:
        if (!formData.agreeTerms) errors.agreeTerms = 'You must agree to the terms'
        break
    }

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 5) {
        setCurrentStep((currentStep + 1) as ApplicationStep)
        setError('')
      }
    }
  }

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as ApplicationStep)
      setError('')
    }
  }

  const handleSubmit = async () => {
    if (!validateStep(5)) return

    setIsLoading(true)
    setError('')

    try {
      // Create FormData for file upload
      const submitData = new FormData()
      
      // Add all form fields
      Object.keys(formData).forEach(key => {
        if (key !== 'documents') {
          const value = (formData as any)[key]
          if (value !== null && value !== undefined) {
            submitData.append(key, String(value))
          }
        }
      })

      // Add files
      formData.documents.forEach((doc, index) => {
        if (doc.file) {
          submitData.append(`document_${index}_type`, doc.type)
          submitData.append(`document_${index}_file`, doc.file)
        }
      })

      const response = await fetch('/api/applications/submit', {
        method: 'POST',
        body: submitData
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.message || 'Failed to submit application')
        return
      }

      setSuccess('Application submitted successfully!')
      setTimeout(() => {
        router.push('/student/dashboard')
      }, 2000)
    } catch (err) {
      setError('An error occurred. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-200px)] bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {[1, 2, 3, 4, 5].map(step => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step <= currentStep
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step}
                </div>
                {step < 5 && (
                  <div
                    className={`w-12 h-1 mx-2 ${
                      step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800">
              {currentStep === 1 && 'Personal Information'}
              {currentStep === 2 && 'Academic Background'}
              {currentStep === 3 && 'Select Program & Intake'}
              {currentStep === 4 && 'Upload Documents'}
              {currentStep === 5 && 'Review & Submit'}
            </h2>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            {success}
          </div>
        )}

        {/* Form Content */}
        <div className="card p-8">
          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={`input w-full ${formErrors.firstName ? 'border-red-500' : ''}`}
                  />
                  {formErrors.firstName && <p className="text-red-500 text-sm mt-1">{formErrors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={`input w-full ${formErrors.lastName ? 'border-red-500' : ''}`}
                  />
                  {formErrors.lastName && <p className="text-red-500 text-sm mt-1">{formErrors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleInputChange}
                    className={`input w-full ${formErrors.dateOfBirth ? 'border-red-500' : ''}`}
                  />
                  {formErrors.dateOfBirth && <p className="text-red-500 text-sm mt-1">{formErrors.dateOfBirth}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Gender *</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className={`input w-full ${formErrors.gender ? 'border-red-500' : ''}`}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {formErrors.gender && <p className="text-red-500 text-sm mt-1">{formErrors.gender}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nationality *</label>
                <input
                  type="text"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleInputChange}
                  className={`input w-full ${formErrors.nationality ? 'border-red-500' : ''}`}
                />
                {formErrors.nationality && <p className="text-red-500 text-sm mt-1">{formErrors.nationality}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className={`input w-full ${formErrors.phoneNumber ? 'border-red-500' : ''}`}
                  />
                  {formErrors.phoneNumber && <p className="text-red-500 text-sm mt-1">{formErrors.phoneNumber}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className={`input w-full ${formErrors.address ? 'border-red-500' : ''}`}
                />
                {formErrors.address && <p className="text-red-500 text-sm mt-1">{formErrors.address}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`input w-full ${formErrors.city ? 'border-red-500' : ''}`}
                />
                {formErrors.city && <p className="text-red-500 text-sm mt-1">{formErrors.city}</p>}
              </div>
            </div>
          )}

          {/* Step 2: Academic Background */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Highest Qualification *</label>
                <select
                  name="highestQualification"
                  value={formData.highestQualification}
                  onChange={handleInputChange}
                  className={`input w-full ${formErrors.highestQualification ? 'border-red-500' : ''}`}
                >
                  <option value="">Select Qualification</option>
                  <option value="O-Level">O-Level</option>
                  <option value="IGCSE">IGCSE</option>
                  <option value="Grade 12">Grade 12</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Bachelor">Bachelor's Degree</option>
                </select>
                {formErrors.highestQualification && <p className="text-red-500 text-sm mt-1">{formErrors.highestQualification}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Institution Name *</label>
                <input
                  type="text"
                  name="institutionName"
                  value={formData.institutionName}
                  onChange={handleInputChange}
                  className={`input w-full ${formErrors.institutionName ? 'border-red-500' : ''}`}
                />
                {formErrors.institutionName && <p className="text-red-500 text-sm mt-1">{formErrors.institutionName}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Graduation Year *</label>
                  <input
                    type="number"
                    name="graduationYear"
                    value={formData.graduationYear}
                    onChange={handleInputChange}
                    className={`input w-full ${formErrors.graduationYear ? 'border-red-500' : ''}`}
                    min="1990"
                    max="2025"
                  />
                  {formErrors.graduationYear && <p className="text-red-500 text-sm mt-1">{formErrors.graduationYear}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">GPA *</label>
                  <input
                    type="text"
                    name="gpa"
                    value={formData.gpa}
                    onChange={handleInputChange}
                    className={`input w-full ${formErrors.gpa ? 'border-red-500' : ''}`}
                    placeholder="e.g., 3.8"
                  />
                  {formErrors.gpa && <p className="text-red-500 text-sm mt-1">{formErrors.gpa}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Program & Intake Selection */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Program *</label>
                <select
                  name="programId"
                  value={formData.programId}
                  onChange={handleInputChange}
                  className={`input w-full ${formErrors.programId ? 'border-red-500' : ''}`}
                >
                  <option value="">Choose a Program</option>
                  {courses.map(course => (
                    <option key={course.id} value={course.id}>
                      {course.title} - {course.department}
                    </option>
                  ))}
                </select>
                {formErrors.programId && <p className="text-red-500 text-sm mt-1">{formErrors.programId}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Intake Date *</label>
                <select
                  name="intakeDate"
                  value={formData.intakeDate}
                  onChange={handleInputChange}
                  className={`input w-full ${formErrors.intakeDate ? 'border-red-500' : ''}`}
                >
                  <option value="">Choose an Intake</option>
                  {intakes.map(intake => (
                    <option key={intake.date.toISOString()} value={intake.date.toISOString()}>
                      {intake.label}
                    </option>
                  ))}
                </select>
                {formErrors.intakeDate && <p className="text-red-500 text-sm mt-1">{formErrors.intakeDate}</p>}
              </div>

              {formData.programId && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    Selected Program: <strong>{courses.find(c => c.id === formData.programId)?.title}</strong>
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Document Upload */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <p className="text-sm text-gray-600">Upload the following documents:</p>
              {formData.documents.map((doc, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-semibold text-gray-700">{doc.type}</label>
                    {doc.file && <span className="text-sm text-green-600">✓ Uploaded</span>}
                  </div>
                  <input
                    type="file"
                    onChange={(e) => {
                      if (e.target.files?.[0]) {
                        handleFileChange(index, e.target.files[0])
                      }
                    }}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  <p className="text-xs text-gray-500 mt-1">Accepted formats: PDF, JPG, PNG (Max 5MB)</p>
                </div>
              ))}
              {formErrors.documents && <p className="text-red-500 text-sm">{formErrors.documents}</p>}
            </div>
          )}

          {/* Step 5: Review & Submit */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Personal Information</h3>
                  <p className="text-sm text-gray-700">
                    {formData.firstName} {formData.lastName} | {formData.nationality}
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Academic Background</h3>
                  <p className="text-sm text-gray-700">
                    {formData.highestQualification} from {formData.institutionName} ({formData.graduationYear})
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Application For</h3>
                  <p className="text-sm text-gray-700">
                    {courses.find(c => c.id === formData.programId)?.title} - {formatIntakeDate(new Date(formData.intakeDate))}
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Documents</h3>
                  <p className="text-sm text-gray-700">
                    {formData.documents.filter(d => d.file).length} document(s) uploaded
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                  className="w-5 h-5 mt-1"
                />
                <label htmlFor="agreeTerms" className="text-sm text-gray-700">
                  I certify that all information provided in this application is true and accurate to the best of my knowledge
                </label>
              </div>
              {formErrors.agreeTerms && <p className="text-red-500 text-sm">{formErrors.agreeTerms}</p>}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8 pt-6 border-t">
            <Button
              onClick={handlePrevStep}
              variant="outline"
              disabled={currentStep === 1 || isLoading}
              className="flex-1"
            >
              Previous
            </Button>

            {currentStep < 5 ? (
              <Button
                onClick={handleNextStep}
                disabled={isLoading}
                className="flex-1"
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {isLoading ? 'Submitting...' : 'Submit Application'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
