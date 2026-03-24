'use client'

import Link from 'next/link'
import { FileText, CreditCard, Settings, LogOut, Upload } from 'lucide-react'

export default function DashboardPage() {
  // Mock data - in production, fetch from Supabase
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    plan: 'free',
    scansRemaining: 2
  }

  const recentScans = [
    { id: 1, fileName: 'john_resume_v2.pdf', date: '2024-03-20', score: 85 },
    { id: 2, fileName: 'resume_tech.pdf', date: '2024-03-18', score: 78 },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">ResumeATS Pro</Link>
          <div className="flex items-center space-x-6">
            <Link href="/scanner" className="text-gray-600 hover:text-gray-900">Scanner</Link>
            <Link href="/templates" className="text-gray-600 hover:text-gray-900">Templates</Link>
          </div>
        </nav>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">Manage your resumes and track your ATS scores</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card">
              <nav className="space-y-2">
                <Link href="/dashboard" className="flex items-center px-4 py-3 bg-blue-50 text-primary rounded-lg font-semibold">
                  <FileText className="mr-3" size={20} />
                  Dashboard
                </Link>
                <Link href="/dashboard/scans" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <Upload className="mr-3" size={20} />
                  My Scans
                </Link>
                <Link href="/dashboard/billing" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <CreditCard className="mr-3" size={20} />
                  Billing
                </Link>
                <Link href="/dashboard/settings" className="flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <Settings className="mr-3" size={20} />
                  Settings
                </Link>
                <button className="w-full flex items-center px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg">
                  <LogOut className="mr-3" size={20} />
                  Log Out
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="card">
                <p className="text-gray-600 mb-2">Current Plan</p>
                <p className="text-2xl font-bold capitalize">{user.plan}</p>
                {user.plan === 'free' && (
                  <Link href="/pricing" className="text-primary text-sm hover:underline mt-2 inline-block">
                    Upgrade to Pro →
                  </Link>
                )}
              </div>
              
              <div className="card">
                <p className="text-gray-600 mb-2">Scans Remaining</p>
                <p className="text-2xl font-bold">{user.scansRemaining}/3</p>
                <Link href="/scanner" className="text-primary text-sm hover:underline mt-2 inline-block">
                  Scan Resume →
                </Link>
              </div>
              
              <div className="card">
                <p className="text-gray-600 mb-2">Total Scans</p>
                <p className="text-2xl font-bold">{recentScans.length}</p>
                <p className="text-sm text-gray-500 mt-2">Avg Score: 82</p>
              </div>
            </div>

            {/* Upgrade Banner */}
            {user.plan === 'free' && (
              <div className="card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <h3 className="text-xl font-bold mb-2">Upgrade to Pro</h3>
                <p className="mb-4">Get unlimited scans + all premium templates for just ₹299/month</p>
                <Link href="/pricing" className="inline-block bg-white text-primary px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
                  Upgrade Now
                </Link>
              </div>
            )}

            {/* Recent Scans */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-4">Recent Scans</h2>
              {recentScans.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="mx-auto mb-4 text-gray-300" size={64} />
                  <p className="text-gray-500 mb-4">No scans yet</p>
                  <Link href="/scanner" className="btn-primary">
                    Scan Your First Resume
                  </Link>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4">File Name</th>
                        <th className="text-left py-3 px-4">Date</th>
                        <th className="text-left py-3 px-4">ATS Score</th>
                        <th className="text-left py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentScans.map((scan) => (
                        <tr key={scan.id} className="border-b border-gray-100">
                          <td className="py-3 px-4">{scan.fileName}</td>
                          <td className="py-3 px-4 text-gray-600">{scan.date}</td>
                          <td className="py-3 px-4">
                            <span className={`font-bold ${scan.score >= 80 ? 'text-success' : scan.score >= 60 ? 'text-warning' : 'text-danger'}`}>
                              {scan.score}/100
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <button className="text-primary hover:underline">View Report</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
