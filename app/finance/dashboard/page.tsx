'use client'
import React from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Button } from '@/components/ui/Button'

export default function FinanceDashboard() {
  const { data: session } = useSession()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Finance Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome, {session?.user?.name}!</p>
        </div>
        <Button variant="outline" onClick={() => signOut({ callbackUrl: '/' })}>
          Sign Out
        </Button>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="text-4xl font-bold text-green-600 mb-2">$2.4M</div>
          <p className="text-gray-600">Total Revenue</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-blue-600 mb-2">$1.8M</div>
          <p className="text-gray-600">Paid Tuitions</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-yellow-600 mb-2">$600K</div>
          <p className="text-gray-600">Pending Payments</p>
        </div>
        <div className="card p-6">
          <div className="text-4xl font-bold text-red-600 mb-2">42</div>
          <p className="text-gray-600">Overdue Invoices</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Payments */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Payments</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">Alice Johnson</p>
                  <p className="text-sm text-gray-600">MBA Program - Dec 1, 2024</p>
                </div>
                <span className="font-bold text-green-600">$8,000</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">Michael Chen</p>
                  <p className="text-sm text-gray-600">CS Program - Nov 30, 2024</p>
                </div>
                <span className="font-bold text-green-600">$15,000</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">Emily Davis</p>
                  <p className="text-sm text-gray-600">Law Program - Overdue</p>
                </div>
                <span className="font-bold text-red-600">$12,500</span>
              </div>
            </div>
          </div>

          {/* Invoices */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Invoice Management</h2>
            <div className="space-y-3">
              <Button variant="ghost" className="w-full justify-start">
                📄 Generate Invoices
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                📧 Send Payment Reminders
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                📊 Financial Reports
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                💳 Process Refunds
              </Button>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Department Card */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Department Info</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500">Name</p>
                <p className="font-semibold text-gray-800">{session?.user?.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Department</p>
                <p className="font-semibold text-blue-600">Finance</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-semibold text-gray-800">{session?.user?.email}</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="card p-6">
            <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start">
                🏦 Bank Accounts
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                📈 Revenue Analytics
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                👥 Student Accounts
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
