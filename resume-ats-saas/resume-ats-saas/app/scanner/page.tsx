'use client'

import { useState } from 'react'
import { Upload, Loader2, CheckCircle, XCircle, AlertCircle, Download } from 'lucide-react'
import Link from 'next/link'

export default function ScannerPage() {
  const [file, setFile] = useState<File | null>(null)
  const [jobDescription, setJobDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [scansRemaining, setScansRemaining] = useState(3) // Mock value, get from user session

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0]
      if (selectedFile.type === 'application/pdf' || 
          selectedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        setFile(selectedFile)
        setError('')
      } else {
        setError('Please upload a PDF or DOCX file')
      }
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0]
      if (droppedFile.type === 'application/pdf' || 
          droppedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        setFile(droppedFile)
        setError('')
      } else {
        setError('Please upload a PDF or DOCX file')
      }
    }
  }

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload a resume file')
      return
    }

    setLoading(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('file', file)
      if (jobDescription) {
        formData.append('jobDescription', jobDescription)
      }

      const response = await fetch('/api/analyze-resume', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setResult(data.data)
        setScansRemaining(prev => Math.max(0, prev - 1))
      } else {
        setError(data.error || 'Failed to analyze resume')
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success'
    if (score >= 60) return 'text-warning'
    return 'text-danger'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">ResumeATS Pro</Link>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              {scansRemaining > 0 ? `${scansRemaining}/3 free scans remaining` : 'No scans remaining'}
            </span>
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
          </div>
        </nav>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Upload */}
          <div>
            <div className="card">
              <h2 className="text-2xl font-bold mb-4">Upload Your Resume</h2>
              
              {/* File Upload */}
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
              >
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="mx-auto mb-4 text-gray-400" size={48} />
                  <p className="text-lg font-semibold mb-2">
                    {file ? file.name : 'Drop your resume here or click to browse'}
                  </p>
                  <p className="text-sm text-gray-500">Supports PDF and DOCX (Max 5MB)</p>
                </label>
              </div>

              {error && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start">
                  <XCircle className="text-red-500 mr-2 flex-shrink-0" size={20} />
                  <p className="text-red-800">{error}</p>
                </div>
              )}

              {/* Job Description (Optional) */}
              <div className="mt-6">
                <label className="block text-sm font-semibold mb-2">
                  Job Description (Optional)
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the job description here to get keyword match analysis..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent h-32"
                />
              </div>

              {/* Analyze Button */}
              <button
                onClick={handleAnalyze}
                disabled={!file || loading || scansRemaining === 0}
                className="w-full mt-6 btn-primary disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 animate-spin" size={20} />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2" size={20} />
                    Analyze Resume
                  </>
                )}
              </button>

              {scansRemaining === 0 && (
                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-yellow-800 font-semibold mb-2">You've used all free scans!</p>
                  <Link href="/pricing" className="text-primary hover:underline">
                    Upgrade to Pro for unlimited scans →
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Results */}
          <div>
            {!result ? (
              <div className="card text-center py-12">
                <BarChart3 className="mx-auto mb-4 text-gray-300" size={64} />
                <p className="text-gray-500">Upload your resume to see ATS analysis</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Overall Score */}
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Your ATS Score</h3>
                    <span className="text-sm text-gray-500">{file?.name}</span>
                  </div>
                  
                  <div className="flex items-center justify-center mb-4">
                    <div className="text-center">
                      <div className={`text-6xl font-bold ${getScoreColor(result.overallScore)}`}>
                        {result.overallScore}
                      </div>
                      <div className="text-2xl text-gray-400">/100</div>
                    </div>
                    <CheckCircle className={`ml-6 ${getScoreColor(result.overallScore)}`} size={48} />
                  </div>
                  
                  <div className="text-center">
                    <span className={`inline-block px-6 py-2 rounded-full font-semibold ${getScoreBgColor(result.overallScore)}`}>
                      {result.grade}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-6">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${result.overallScore >= 80 ? 'bg-success' : result.overallScore >= 60 ? 'bg-warning' : 'bg-danger'}`}
                        style={{ width: `${result.overallScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Score Breakdown */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Score Breakdown</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Sections</span>
                        <span className="text-sm font-bold">{result.breakdown.sections}/25</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${(result.breakdown.sections/25)*100}%` }} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Keywords</span>
                        <span className="text-sm font-bold">{result.breakdown.keywords}/35</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${(result.breakdown.keywords/35)*100}%` }} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Formatting</span>
                        <span className="text-sm font-bold">{result.breakdown.formatting}/20</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${(result.breakdown.formatting/20)*100}%` }} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">Contact Info</span>
                        <span className="text-sm font-bold">{result.breakdown.contact}/10</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${(result.breakdown.contact/10)*100}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Keywords */}
                {result.foundKeywords.length > 0 && (
                  <div className="card">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <CheckCircle className="mr-2 text-success" size={20} />
                      Found Keywords ({result.foundKeywords.length})
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {result.foundKeywords.map((keyword: string, i: number) => (
                        <span key={i} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {result.missingKeywords.length > 0 && (
                  <div className="card">
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <XCircle className="mr-2 text-danger" size={20} />
                      Missing Keywords ({result.missingKeywords.length})
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {result.missingKeywords.map((keyword: string, i: number) => (
                        <span key={i} className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm">
                          {keyword}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">
                      💡 Add these keywords to increase your match rate
                    </p>
                  </div>
                )}

                {/* Suggestions */}
                {result.suggestions.length > 0 && (
                  <div className="card">
                    <h3 className="text-lg font-semibold mb-4">Suggestions</h3>
                    <div className="space-y-3">
                      {result.suggestions.map((suggestion: any, i: number) => (
                        <div key={i} className="flex items-start">
                          <AlertCircle 
                            className={`mr-2 flex-shrink-0 mt-1 ${
                              suggestion.type === 'critical' ? 'text-danger' :
                              suggestion.type === 'important' ? 'text-warning' :
                              'text-gray-400'
                            }`} 
                            size={20} 
                          />
                          <div>
                            <p className="font-semibold text-sm">{suggestion.title}</p>
                            <p className="text-sm text-gray-600">{suggestion.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Next Steps</h3>
                  <div className="space-y-3">
                    <Link href="/templates" className="block w-full btn-primary text-center">
                      Browse ATS-Optimized Templates
                    </Link>
                    <button className="w-full btn-secondary">
                      <Download className="mr-2" size={20} />
                      Download Report (PDF)
                    </button>
                    {scansRemaining > 0 && (
                      <button 
                        onClick={() => { setResult(null); setFile(null); setJobDescription(''); }}
                        className="w-full btn-secondary"
                      >
                        Scan Another Resume
                      </button>
                    )}
                  </div>
                  
                  {scansRemaining === 0 && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                      <p className="font-semibold mb-2">Want unlimited scans?</p>
                      <Link href="/pricing" className="text-primary hover:underline">
                        Upgrade to Pro →
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Fix the import
import { BarChart3 } from 'lucide-react'
