'use client'

import Link from 'next/link'
import { CheckCircle, Upload, BarChart3, Download, Star, Shield, Zap } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-primary">ResumeATS Pro</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-600 hover:text-gray-900">Features</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</Link>
            <Link href="/templates" className="text-gray-600 hover:text-gray-900">Templates</Link>
            <Link href="/login" className="text-gray-600 hover:text-gray-900">Login</Link>
            <Link href="/scanner" className="btn-primary">Try Free</Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Beat ATS Bots.<br />
              <span className="text-primary">Land Interviews.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Get your ATS score in 60 seconds. See what recruiters see before you hit "Apply"
            </p>
            <Link href="/scanner" className="inline-flex items-center bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors shadow-lg">
              <Upload className="mr-2" size={24} />
              Scan My Resume Free
            </Link>
            <div className="mt-6 flex items-center justify-center space-x-2 text-gray-600">
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <span className="ml-2">4.8/5 from 2,500+ job seekers</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-12">
            <div className="card max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600">Your ATS Score</span>
                <span className="text-sm text-gray-500">modern_resume.pdf</span>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="text-6xl font-bold text-success">92</div>
                  <div className="text-2xl text-gray-400">/100</div>
                </div>
                <CheckCircle className="ml-4 text-success" size={48} />
              </div>
              <div className="mt-4 text-center">
                <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
                  Excellent - Ready to Apply
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-white border-y border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-600">
            <div className="flex items-center">
              <CheckCircle className="mr-2 text-primary" size={20} />
              <span>15,234 resumes scanned this month</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2 text-primary" size={20} />
              <span>2,450 users got hired</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="mr-2 text-primary" size={20} />
              <span>95% ATS pass rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Upload Resume</h3>
              <p className="text-gray-600">Upload your PDF or DOCX file in seconds. No signup required for first scan.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Get ATS Score</h3>
              <p className="text-gray-600">Instant analysis with detailed breakdown, missing keywords, and suggestions.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Download Template</h3>
              <p className="text-gray-600">Get ATS-optimized templates to fix issues and improve your score.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why ResumeATS Pro?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card">
              <CheckCircle className="text-primary mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">ATS Scanner</h3>
              <p className="text-gray-600">Know your score before applying. See exactly what recruiters see.</p>
            </div>
            <div className="card">
              <Download className="text-primary mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Pro Templates</h3>
              <p className="text-gray-600">20+ recruiter-ready designs with 90+ ATS scores.</p>
            </div>
            <div className="card">
              <Zap className="text-primary mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">Keyword Match</h3>
              <p className="text-gray-600">Never miss important skills from job descriptions again.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Simple Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="card border-2 border-gray-200">
              <h3 className="text-2xl font-bold mb-4">Free</h3>
              <div className="text-4xl font-bold mb-4">₹0</div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>3 ATS scans</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>Basic templates</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>Email support</span>
                </li>
              </ul>
              <Link href="/scanner" className="block w-full text-center btn-secondary">
                Try Free
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="card border-2 border-primary relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-4">Pro</h3>
              <div className="text-4xl font-bold mb-4">
                ₹299<span className="text-lg text-gray-500">/month</span>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>Unlimited ATS scans</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>All premium templates</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>Priority support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>Download reports</span>
                </li>
              </ul>
              <Link href="/signup" className="block w-full text-center btn-primary">
                Get Pro
              </Link>
            </div>

            {/* Single Scan */}
            <div className="card border-2 border-gray-200">
              <h3 className="text-2xl font-bold mb-4">Single Scan</h3>
              <div className="text-4xl font-bold mb-4">₹99</div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>1 additional scan</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>Save scan history</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                  <span>Email support</span>
                </li>
              </ul>
              <Link href="/signup" className="block w-full text-center btn-secondary">
                Buy Scan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-12 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-600">
            <div className="flex items-center">
              <Shield className="mr-2" size={20} />
              <span>SSL Encrypted</span>
            </div>
            <div className="flex items-center">
              <Shield className="mr-2" size={20} />
              <span>Secure Payments</span>
            </div>
            <div className="flex items-center">
              <Shield className="mr-2" size={20} />
              <span>Privacy First</span>
            </div>
            <div className="flex items-center">
              <span className="text-2xl mr-2">🇮🇳</span>
              <span>Made in India</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">ResumeATS Pro</h3>
              <p className="text-gray-400">Beat ATS bots and land your dream job.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/scanner" className="hover:text-white">ATS Scanner</Link></li>
                <li><Link href="/templates" className="hover:text-white">Templates</Link></li>
                <li><Link href="#pricing" className="hover:text-white">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/about" className="hover:text-white">About</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ResumeATS Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
