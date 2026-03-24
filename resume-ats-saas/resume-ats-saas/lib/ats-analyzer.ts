import pdf from 'pdf-parse'
import mammoth from 'mammoth'

// Extract text from PDF
export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    const data = await pdf(buffer)
    return data.text
  } catch (error) {
    throw new Error('Failed to extract text from PDF')
  }
}

// Extract text from DOCX
export async function extractTextFromDOCX(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer })
    return result.value
  } catch (error) {
    throw new Error('Failed to extract text from DOCX')
  }
}

// Detect resume sections
export function detectSections(text: string) {
  const textLower = text.toLowerCase()
  
  return {
    contact: /email|phone|linkedin|@/.test(textLower),
    summary: /summary|objective|profile/.test(textLower),
    experience: /experience|work history|employment/.test(textLower),
    education: /education|degree|university|college/.test(textLower),
    skills: /skills|technical skills|expertise/.test(textLower)
  }
}

// Common tech keywords (expand this list)
const TECH_KEYWORDS = [
  'python', 'javascript', 'react', 'node.js', 'nodejs', 'aws', 'azure',
  'docker', 'kubernetes', 'sql', 'mongodb', 'postgresql', 'git', 'github',
  'agile', 'scrum', 'ci/cd', 'rest api', 'microservices', 'typescript',
  'java', 'c++', 'golang', 'ruby', 'php', 'django', 'flask', 'angular',
  'vue', 'express', 'spring', 'hadoop', 'spark', 'machine learning',
  'data science', 'devops', 'linux', 'redis', 'elasticsearch', 'graphql'
]

// Extract keywords from text
export function extractKeywords(text: string): string[] {
  const textLower = text.toLowerCase()
  const found: string[] = []
  
  for (const keyword of TECH_KEYWORDS) {
    if (textLower.includes(keyword)) {
      found.push(keyword)
    }
  }
  
  return [...new Set(found)] // Remove duplicates
}

// Match resume with job description
export function matchWithJobDescription(resumeText: string, jobDescription: string) {
  const jobKeywords = extractKeywords(jobDescription)
  const resumeKeywords = extractKeywords(resumeText)
  
  const matched = resumeKeywords.filter(k => jobKeywords.includes(k))
  const missing = jobKeywords.filter(k => !resumeKeywords.includes(k))
  
  const matchPercentage = jobKeywords.length > 0 
    ? (matched.length / jobKeywords.length) * 100 
    : 0
  
  return {
    matched,
    missing,
    matchPercentage: Math.round(matchPercentage)
  }
}

// Check formatting issues
export function checkFormatting(text: string, fileSize: number) {
  let score = 100
  const issues: string[] = []
  
  // Check file size (in bytes, convert to MB)
  const fileSizeMB = fileSize / (1024 * 1024)
  if (fileSizeMB > 1) {
    score -= 10
    issues.push('File size too large - avoid heavy graphics')
  }
  
  // Check for tables/columns
  if (text.includes('\t') || text.includes('|')) {
    score -= 10
    issues.push('Avoid tables and columns - use simple lists')
  }
  
  // Check for special characters
  const specialChars = ['•', '→', '★', '◆']
  if (specialChars.some(char => text.includes(char))) {
    score -= 5
    issues.push('Use simple bullet points (- or *) instead of special characters')
  }
  
  // Check length
  const wordCount = text.split(/\s+/).length
  if (wordCount < 300) {
    score -= 15
    issues.push('Resume too short - aim for 400-600 words')
  } else if (wordCount > 800) {
    score -= 10
    issues.push('Resume too long - keep under 800 words')
  }
  
  return { score: Math.max(score, 0), issues }
}

// Action verbs list
const ACTION_VERBS = [
  'led', 'managed', 'developed', 'created', 'implemented', 'improved',
  'increased', 'reduced', 'achieved', 'built', 'designed', 'launched',
  'optimized', 'coordinated', 'established', 'executed'
]

// Calculate ATS score
export function calculateATSScore(
  resumeText: string,
  jobDescription: string | null,
  fileSize: number
) {
  const scores: any = {}
  
  // 1. Section Completeness (25 points)
  const sections = detectSections(resumeText)
  const sectionScore = Object.values(sections).filter(Boolean).length * 5
  scores.sections = Math.min(sectionScore, 25)
  
  // 2. Keyword Match (35 points)
  let keywordScore = 0
  let matchData = null
  
  if (jobDescription) {
    matchData = matchWithJobDescription(resumeText, jobDescription)
    keywordScore = (matchData.matchPercentage / 100) * 35
  } else {
    const foundKeywords = extractKeywords(resumeText)
    keywordScore = Math.min(foundKeywords.length * 2, 35)
  }
  scores.keywords = Math.round(keywordScore)
  
  // 3. Formatting (20 points)
  const formatCheck = checkFormatting(resumeText, fileSize)
  scores.formatting = Math.round(formatCheck.score * 0.2)
  
  // 4. Contact Information (10 points)
  let contactScore = 0
  const textLower = resumeText.toLowerCase()
  if (/@|email/.test(textLower)) contactScore += 5
  if (/phone|mobile|\+91|\d{10}/.test(textLower)) contactScore += 5
  scores.contact = contactScore
  
  // 5. Action Verbs (10 points)
  const actionScore = Math.min(
    ACTION_VERBS.filter(verb => textLower.includes(verb)).length * 2,
    10
  )
  scores.actionVerbs = actionScore
  
  // Total Score
  const totalScore = Object.values(scores).reduce((a: any, b: any) => a + b, 0)
  
  // Determine grade
  let grade = 'Needs Improvement'
  if (totalScore >= 80) grade = 'Excellent'
  else if (totalScore >= 60) grade = 'Good'
  else if (totalScore >= 40) grade = 'Fair'
  
  return {
    totalScore: Math.round(totalScore),
    grade,
    breakdown: scores,
    sections,
    formatIssues: formatCheck.issues,
    matchData
  }
}

// Generate suggestions
export function generateSuggestions(analysis: any, foundKeywords: string[], missingKeywords: string[]) {
  const suggestions: any[] = []
  
  // Section suggestions
  if (!analysis.sections.contact) {
    suggestions.push({
      type: 'critical',
      title: 'Add Contact Information',
      description: 'Include email, phone, and LinkedIn profile at the top of your resume'
    })
  }
  
  if (!analysis.sections.skills) {
    suggestions.push({
      type: 'important',
      title: 'Add Skills Section',
      description: 'Create a dedicated skills section with relevant technical and soft skills'
    })
  }
  
  if (!analysis.sections.experience) {
    suggestions.push({
      type: 'critical',
      title: 'Add Work Experience',
      description: 'Include your work history with job titles, companies, and dates'
    })
  }
  
  // Keyword suggestions
  if (missingKeywords.length > 0) {
    suggestions.push({
      type: 'important',
      title: 'Add Missing Keywords',
      description: `Include these keywords from the job description: ${missingKeywords.slice(0, 5).join(', ')}`
    })
  }
  
  // Formatting suggestions
  if (analysis.formatIssues && analysis.formatIssues.length > 0) {
    analysis.formatIssues.forEach((issue: string) => {
      suggestions.push({
        type: 'warning',
        title: 'Formatting Issue',
        description: issue
      })
    })
  }
  
  // Generic improvements
  if (analysis.totalScore < 70) {
    suggestions.push({
      type: 'tip',
      title: 'Use Action Verbs',
      description: 'Start bullet points with strong verbs: Led, Managed, Developed, Achieved, Implemented'
    })
    
    suggestions.push({
      type: 'tip',
      title: 'Quantify Achievements',
      description: 'Add numbers and metrics: "Increased sales by 30%", "Managed team of 5", "Reduced costs by $50K"'
    })
  }
  
  return suggestions
}

// Main analysis function
export async function analyzeResume(
  file: File,
  jobDescription?: string
): Promise<any> {
  try {
    const buffer = Buffer.from(await file.arrayBuffer())
    let resumeText = ''
    
    // Extract text based on file type
    if (file.type === 'application/pdf') {
      resumeText = await extractTextFromPDF(buffer)
    } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      resumeText = await extractTextFromDOCX(buffer)
    } else {
      throw new Error('Unsupported file type. Please upload PDF or DOCX')
    }
    
    if (!resumeText || resumeText.trim().length < 100) {
      throw new Error('Could not extract enough text from resume. Please ensure the file is not scanned or image-based.')
    }
    
    // Perform analysis
    const analysis = calculateATSScore(resumeText, jobDescription || null, file.size)
    const foundKeywords = extractKeywords(resumeText)
    const missingKeywords = jobDescription 
      ? matchWithJobDescription(resumeText, jobDescription).missing 
      : []
    
    const suggestions = generateSuggestions(analysis, foundKeywords, missingKeywords)
    
    return {
      success: true,
      data: {
        overallScore: analysis.totalScore,
        grade: analysis.grade,
        breakdown: analysis.breakdown,
        sectionsFound: analysis.sections,
        foundKeywords: foundKeywords.slice(0, 20),
        missingKeywords: missingKeywords.slice(0, 10),
        suggestions,
        analyzedAt: new Date().toISOString()
      }
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to analyze resume'
    }
  }
}
