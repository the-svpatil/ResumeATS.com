import { NextRequest, NextResponse } from 'next/server'
import { analyzeResume } from '@/lib/ats-analyzer'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const jobDescription = formData.get('jobDescription') as string | null

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      )
    }

    // Analyze the resume
    const result = await analyzeResume(file, jobDescription || undefined)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      )
    }

    // In production, you would:
    // 1. Check user's scan count
    // 2. Save scan to database
    // 3. Deduct scan count
    // For MVP, we'll just return the result

    return NextResponse.json(result)
  } catch (error: any) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to analyze resume' },
      { status: 500 }
    )
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
}
