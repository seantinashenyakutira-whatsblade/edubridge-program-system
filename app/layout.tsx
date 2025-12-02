import './globals.css'
import React from 'react'
import { AuthProvider } from './providers'
import Header from '@/components/Header'

export const metadata = {
  title: 'EduBridge',
  description: 'Educational institution application platform'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Header />
          <main className="mx-auto max-w-6xl p-6 min-h-screen">{children}</main>
          <footer className="w-full bg-gray-900 text-white mt-12 py-8">
            <div className="mx-auto max-w-6xl px-6">
              <div className="grid grid-cols-3 gap-8 mb-6">
                <div>
                  <h3 className="font-bold mb-2">About EduBridge</h3>
                  <p className="text-gray-400 text-sm">Connecting students with quality educational programs worldwide.</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Quick Links</h3>
                  <ul className="text-gray-400 text-sm space-y-1">
                    <li><a href="/programs" className="hover:text-white">Browse Programs</a></li>
                    <li><a href="/signup" className="hover:text-white">Get Started</a></li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Contact</h3>
                  <p className="text-gray-400 text-sm">support@edubridge.com</p>
                </div>
              </div>
          <div className="border-t border-gray-700 pt-4">
            <div className="grid grid-cols-2 gap-8 items-end mb-6">
              <p className="text-gray-400 text-sm">© {new Date().getFullYear()} EduBridge. All rights reserved.</p>
              <div className="text-right">
                <p className="text-gray-400 text-xs mb-2">Powered by</p>
                <div className="flex items-center justify-end gap-2">
                  <img src="/images/cairo-ai-logo.svg" alt="CairoAI" className="h-6" />
                </div>
              </div>
            </div>
          </div>
            </div>
          </footer>
        </AuthProvider>
      </body>
    </html>
  )
}
