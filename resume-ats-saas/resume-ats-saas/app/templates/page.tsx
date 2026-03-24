'use client'

import Link from 'next/link'
import { Download, CheckCircle } from 'lucide-react'

const templates = [
  {
    id: 1,
    name: 'Modern Tech Resume',
    category: 'tech',
    atsScore: 95,
    price: 0,
    isFree: true,
    description: 'Clean and professional template for software engineers',
    downloads: 1245
  },
  {
    id: 2,
    name: 'Creative Designer Resume',
    category: 'creative',
    atsScore: 92,
    price: 0,
    isFree: true,
    description: 'Stand out with this creative template',
    downloads: 890
  },
  {
    id: 3,
    name: 'Executive Manager Resume',
    category: 'executive',
    atsScore: 98,
    price: 0,
    isFree: true,
    description: 'Professional template for managers and executives',
    downloads: 654
  }
]

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">ResumeATS Pro</Link>
          <div className="flex items-center space-x-6">
            <Link href="/scanner" className="text-gray-600 hover:text-gray-900">Scanner</Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
            <Link href="/signup" className="btn-primary">Sign Up</Link>
          </div>
        </nav>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">ATS-Optimized Resume Templates</h1>
          <p className="text-xl text-gray-600">Professional templates with 90+ ATS scores</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div key={template.id} className="card hover:shadow-lg transition-shadow">
              <div className="bg-gray-200 rounded-lg h-64 mb-4 flex items-center justify-center">
                <span className="text-gray-400">Template Preview</span>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold">{template.name}</h3>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-semibold">
                  ATS {template.atsScore}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{template.description}</p>
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold">
                  {template.isFree ? 'Free' : `₹${template.price}`}
                </span>
                <span className="text-sm text-gray-500">{template.downloads} downloads</span>
              </div>
              
              <button className="w-full btn-primary flex items-center justify-center">
                <Download className="mr-2" size={20} />
                {template.isFree ? 'Download Free' : 'Buy Now'}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 card max-w-2xl mx-auto bg-blue-50">
          <div className="flex items-start">
            <CheckCircle className="text-primary mr-4 flex-shrink-0" size={32} />
            <div>
              <h3 className="text-xl font-bold mb-2">Pro Members Get All Templates</h3>
              <p className="text-gray-600 mb-4">
                Upgrade to Pro and get instant access to all 20+ premium templates
              </p>
              <Link href="/signup" className="btn-primary inline-block">
                Upgrade to Pro - ₹299/month
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
