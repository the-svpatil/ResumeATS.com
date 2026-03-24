# 🚀 COMPLETE DEPLOYMENT GUIDE - ResumeATS Pro

## Step 1: Setup Supabase (Database + Auth)

### 1.1 Create Supabase Project
1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with GitHub or email
4. Click "New Project"
5. Fill in:
   - Project name: `resume-ats-pro`
   - Database password: (save this securely)
   - Region: Choose closest to India (Singapore or Mumbai if available)
6. Click "Create new project" (takes 2-3 minutes)

### 1.2 Get API Keys
1. In your Supabase dashboard, click "Settings" (gear icon)
2. Click "API" in sidebar
3. Copy these values:
   - Project URL (looks like: https://xxxxx.supabase.co)
   - anon/public key (starts with: eyJhbGc...)
   - service_role key (starts with: eyJhbGc...)

### 1.3 Create Database Tables
1. In Supabase dashboard, click "SQL Editor"
2. Click "New Query"
3. Copy the entire contents of `/database/schema.sql` file
4. Paste into the editor
5. Click "Run" (bottom right)
6. You should see "Success. No rows returned"

### 1.4 Setup Storage (for resume uploads)
1. Click "Storage" in sidebar
2. Click "Create a new bucket"
3. Name: `resumes`
4. Public bucket: No (keep private)
5. Click "Create bucket"

---

## Step 2: Setup Razorpay (Payment Gateway)

### 2.1 Create Razorpay Account
1. Go to https://razorpay.com
2. Click "Sign Up"
3. Choose "India" as country
4. Fill business details
5. Complete KYC (can start testing immediately)

### 2.2 Get Test Keys
1. Go to Dashboard
2. Click "Settings" → "API Keys"
3. Click "Generate Test Key"
4. Copy:
   - Key ID (starts with: rzp_test_...)
   - Key Secret (click "Show" to reveal)

---

## Step 3: Deploy to Vercel

### 3.1 Push Code to GitHub
```bash
# Open terminal in your project folder
cd resume-ats-saas

# Initialize git
git init
git add .
git commit -m "Initial commit - ResumeATS Pro MVP"

# Create new repo on GitHub:
# Go to github.com → Click "+" → "New repository"
# Name: resume-ats-saas
# Click "Create repository"

# Link and push
git remote add origin https://github.com/YOUR_USERNAME/resume-ats-saas.git
git branch -M main
git push -u origin main
```

### 3.2 Deploy on Vercel
1. Go to https://vercel.com
2. Click "Sign Up" (use GitHub)
3. Click "Add New" → "Project"
4. Import your `resume-ats-saas` repository
5. Click "Import"

### 3.3 Configure Environment Variables
In Vercel deployment settings, add these:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=your_razorpay_secret
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### 3.4 Deploy
1. Click "Deploy" button
2. Wait 2-3 minutes
3. You'll get a live URL like: `https://resume-ats-saas.vercel.app`

---

## Step 4: Test Everything

### 4.1 Test Signup Flow
1. Go to your live site
2. Click "Sign Up"
3. Create test account
4. Check: redirected to scanner page
5. Check Supabase: new row in `users` table

### 4.2 Test Resume Scanner
1. Upload a PDF resume
2. Click "Analyze Resume"
3. Wait 30 seconds
4. Check: ATS score appears

### 4.3 Test Payment (Test Mode)
1. Click "Buy Single Scan"
2. Use test card: 4111 1111 1111 1111
3. CVV: Any 3 digits
4. Payment should succeed

---

## Quick Start Checklist

- [ ] Supabase project created
- [ ] Database tables created
- [ ] Supabase API keys copied
- [ ] Razorpay account created
- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] Environment variables added
- [ ] First deployment successful
- [ ] Signup flow tested
- [ ] Resume scanner tested

---

## You're Ready to Launch! 🎉
