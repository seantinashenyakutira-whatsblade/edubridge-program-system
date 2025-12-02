'use client'
import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { courses, DEPARTMENTS } from '@/lib/data/courses'
import Link from 'next/link'

export default function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const filtered = courses.filter(course => {
    const matchesCategory = !selectedCategory || course.department === selectedCategory
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">All Programs</h1>
        <p className="text-gray-600">Explore our comprehensive range of educational programs</p>
      </div>

      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search programs by name or keyword..."
            className="input flex-1"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3">Filter by Department</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === null
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Departments
            </button>
            {DEPARTMENTS.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-gray-600">Showing {filtered.length} program{filtered.length !== 1 ? 's' : ''}</p>

      {/* Programs Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((course) => (
            <div key={course.id} className="card p-6 hover:shadow-lg transition flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-gray-800 flex-1">{course.title}</h3>
                <span className="badge bg-green-100 text-green-700 text-xs ml-2">{course.rating}★</span>
              </div>

              <p className="text-sm text-blue-600 font-semibold mb-2">{course.department}</p>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-semibold text-gray-800">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tuition:</span>
                  <span className="font-bold text-blue-600">${course.tuition}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Level:</span>
                  <span className="text-gray-800">{course.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Reviews:</span>
                  <span className="text-gray-800">{course.reviews}</span>
                </div>
              </div>

              <div className="border-t pt-4 mt-4 flex gap-2">
                <Link href={`/programs/${course.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
                <Link href={`/protected/apply`} className="flex-1">
                  <Button className="w-full">
                    Apply
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No programs found matching your criteria</p>
          <Button 
            variant="ghost"
            onClick={() => { setSearchTerm(''); setSelectedCategory(null); }}
            className="mt-4"
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}
