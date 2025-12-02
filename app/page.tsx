import React from 'react'
import { Button } from '@/components/ui/Button'
import { courses } from '@/lib/data/courses'
import Link from 'next/link'

export default function HomePage() {
  const featuredCourses = courses.sort((a, b) => b.rating - a.rating).slice(0, 6)

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-12 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to EduBridge</h1>
        <p className="text-xl text-blue-100 mb-8">
          Discover world-class educational programs and start your journey to success
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/programs">
            <Button size="lg" variant="secondary">
              Browse All Programs
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="lg" variant="ghost" className="text-white">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Programs Section */}
      <section>
        <h2 className="text-4xl font-bold mb-2 text-gray-800">Featured Programs</h2>
        <p className="text-gray-600 mb-8">Top-rated courses selected for excellence and career prospects</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <div key={course.id} className="card p-6 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800 flex-1">{course.title}</h3>
                <span className="badge bg-blue-100 text-blue-700 ml-2">{course.rating}★</span>
              </div>
              
              <p className="text-sm text-blue-600 font-semibold mb-2">{course.department}</p>
              <p className="text-gray-600 text-sm mb-4 flex-1">{course.description}</p>
              
              <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                <div className="flex items-center gap-1">
                  <span className="text-gray-500">📚</span>
                  <span className="text-gray-700">{course.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-gray-500">⭐</span>
                  <span className="text-gray-700">{course.reviews} reviews</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-gray-500">💰</span>
                  <span className="font-bold text-blue-600">${course.tuition}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-gray-500">📖</span>
                  <span className="text-gray-700">{course.level}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-auto">
                <Link href={`/programs/${course.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </Link>
                <Link href={`/protected/apply`} className="flex-1">
                  <Button className="w-full">
                    Apply Now
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-50 rounded-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Why Choose EduBridge?</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{courses.length}+</div>
            <p className="text-gray-700 font-semibold">Quality Programs</p>
            <p className="text-gray-500 text-sm">Choose from diverse educational paths</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">{courses.reduce((sum, c) => sum + c.reviews, 0).toLocaleString()}+</div>
            <p className="text-gray-700 font-semibold">Student Reviews</p>
            <p className="text-gray-500 text-sm">Join our global learning community</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
            <p className="text-gray-700 font-semibold">Success Rate</p>
            <p className="text-gray-500 text-sm">Our graduates excel in careers</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <p className="text-gray-700 font-semibold">Support</p>
            <p className="text-gray-500 text-sm">Help whenever you need it</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Future?</h2>
        <p className="text-blue-100 mb-6">Sign up now and explore our complete catalog of programs</p>
        <Link href="/signup">
          <Button size="lg" variant="secondary">
            Create Your Account
          </Button>
        </Link>
      </section>
    </div>
  )
}

