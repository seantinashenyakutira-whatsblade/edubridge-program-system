'use client'
import React from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/Button'

export default function LecturerDashboard() {
  const { data: session } = useSession()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Lecturer Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome, Dr. {session?.user?.name}!</p>
        </div>
        <Button variant="outline" onClick={() => signOut({ callbackUrl: '/' })}>
          Sign Out
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="text-4xl font-bold text-blue-600 mb-2">12</div>
          <p className="text-gray-600">Active Courses</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-green-600 mb-2">324</div>
          <p className="text-gray-600">Total Students</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-yellow-600 mb-2">8</div>
          <p className="text-gray-600">Pending Applications</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-purple-600 mb-2">42</div>
          <p className="text-gray-600">Grades to Submit</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Courses */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">My Courses</h2>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-800">Data Structures & Algorithms</h3>
                  <span className="badge bg-blue-100 text-blue-700">CS 201</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Monday, Wednesday, Friday - 10:00 AM</p>
                <p className="text-sm text-gray-500">📚 45 Students</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-800">Advanced Programming</h3>
                  <span className="badge bg-green-100 text-green-700">CS 301</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Tuesday, Thursday - 2:00 PM</p>
                <p className="text-sm text-gray-500">📚 38 Students</p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-800">Database Management Systems</h3>
                  <span className="badge bg-purple-100 text-purple-700">CS 250</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Monday, Wednesday - 1:00 PM</p>
                <p className="text-sm text-gray-500">📚 52 Students</p>
              </div>
            </div>
          </div>

          {/* Pending Applications */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Student Applications to Review</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">John Doe</p>
                  <p className="text-sm text-gray-600">Computer Science - Waiting for recommendation</p>
                </div>
                <Button size="sm">Review</Button>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">Sarah Smith</p>
                  <p className="text-sm text-gray-600">Data Science - Pending letter</p>
                </div>
                <Button size="sm">Review</Button>
              </div>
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
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-semibold text-gray-800">{session?.user?.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Department</p>
                <p className="font-semibold text-blue-600">Computer Science</p>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Edit Profile
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Actions</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                📋 Grade Students
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                📧 Send Announcements
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                📊 View Analytics
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                ⚙️ Settings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
