'use client'
import React from 'react'
import { Button } from '@/components/ui/Button'
import { courses } from '@/lib/data/courses'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function ProgramDetailPage() {
  const params = useParams()
  const programId = params.id as string
  const program = courses.find((c: typeof courses[0]) => c.id === programId)

  if (!program) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Program not found</h2>
        <Link href="/programs">
          <Button>Back to Programs</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-8">
        <Link href="/programs" className="text-blue-100 hover:text-white mb-4 inline-block">
          ← Back to Programs
        </Link>
        <h1 className="text-4xl font-bold mb-3">{program.title}</h1>
        <div className="flex flex-wrap gap-4 text-blue-100">
          <div className="flex items-center gap-2">
            <span>⭐</span>
            <span>{program.rating} rating ({program.reviews} reviews)</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📚</span>
            <span>{program.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>💰</span>
            <span>${program.tuition} tuition</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Overview */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Program Overview</h2>
            <p className="text-gray-700 leading-relaxed">{program.description}</p>
          </div>

          {/* Key Information */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Key Information</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Department</p>
                <p className="text-lg font-semibold text-gray-800">{program.department}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Duration</p>
                <p className="text-lg font-semibold text-gray-800">{program.duration}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Tuition Fee</p>
                <p className="text-lg font-semibold text-blue-600">${program.tuition}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Student Rating</p>
                <p className="text-lg font-semibold text-gray-800">{program.rating}★ / 5</p>
              </div>
            </div>
          </div>

          {/* Course Details */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Details</h2>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-gray-600">Level</p>
                <p className="text-gray-800">{program.level}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600">Description</p>
                <p className="text-gray-800">{program.description}</p>
              </div>
            </div>
          </div>

          {/* Why Take This Course */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Why Take This Course?</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">✓</span>
                <span className="text-gray-700">Industry-recognized certification</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">✓</span>
                <span className="text-gray-700">Hands-on practical experience</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">✓</span>
                <span className="text-gray-700">Expert instructors with real-world experience</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">✓</span>
                <span className="text-gray-700">Flexible learning schedule</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Summary Card */}
          <div className="card p-6 sticky top-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Program Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Tuition Fee</p>
                <p className="text-2xl font-bold text-blue-600">${program.tuition}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Duration</p>
                <p className="text-lg font-semibold text-gray-800">{program.duration}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600 mb-1">Reviews</p>
                <p className="text-lg font-semibold text-gray-800">{program.reviews}</p>
              </div>
            </div>

            <Link href={`/protected/apply`} className="w-full">
              <Button className="w-full mb-3" size="lg">
                Apply Now
              </Button>
            </Link>

            <Button variant="outline" className="w-full" size="lg">
              Save Program
            </Button>

            <div className="mt-6 pt-6 border-t">
              <h4 className="font-semibold text-gray-800 mb-3">Questions?</h4>
              <p className="text-sm text-gray-600 mb-4">
                Contact our admissions team for more information about this program.
              </p>
              <Button variant="ghost" className="w-full text-left justify-start">
                📧 Email Support
              </Button>
              <Button variant="ghost" className="w-full text-left justify-start">
                💬 Live Chat
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Programs */}
      <div className="card p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Related Programs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses
            .filter((c: typeof courses[0]) => c.department === program.department && c.id !== program.id)
            .slice(0, 3)
            .map((related: typeof courses[0]) => (
              <Link key={related.id} href={`/programs/${related.id}`}>
                <div className="bg-gray-50 hover:bg-gray-100 p-4 rounded-lg transition cursor-pointer">
                  <p className="font-semibold text-gray-800 text-sm line-clamp-2">{related.title}</p>
                  <p className="text-blue-600 text-xs mt-2">${related.tuition} • {related.duration}</p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  )
}
