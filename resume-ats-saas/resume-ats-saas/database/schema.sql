-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    plan VARCHAR(50) DEFAULT 'free',
    scans_remaining INT DEFAULT 3,
    subscription_status VARCHAR(50),
    subscription_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Resume Scans Table
CREATE TABLE resume_scans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,
    file_type VARCHAR(10),
    job_description TEXT,
    ats_score DECIMAL(5,2),
    grade VARCHAR(50),
    analysis_report JSONB,
    found_keywords TEXT[],
    missing_keywords TEXT[],
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_resume_scans_user_id ON resume_scans(user_id);
CREATE INDEX idx_resume_scans_created_at ON resume_scans(created_at);

-- Templates Table
CREATE TABLE templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    category VARCHAR(100),
    preview_image_url TEXT NOT NULL,
    docx_file_url TEXT NOT NULL,
    price DECIMAL(10,2) DEFAULT 0,
    is_free BOOLEAN DEFAULT false,
    ats_score INT,
    downloads_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true
);

-- Template Purchases Table
CREATE TABLE template_purchases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    template_id UUID REFERENCES templates(id) ON DELETE SET NULL,
    amount_paid DECIMAL(10,2) NOT NULL,
    payment_id VARCHAR(255),
    payment_status VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Payments Table
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    payment_type VARCHAR(50),
    razorpay_payment_id VARCHAR(255),
    razorpay_order_id VARCHAR(255),
    status VARCHAR(50),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_payments_user_id ON payments(user_id);

-- Insert some free templates
INSERT INTO templates (name, slug, description, category, preview_image_url, docx_file_url, price, is_free, ats_score, is_active)
VALUES 
('Modern Tech Resume', 'modern-tech-resume', 'Clean and professional template for software engineers', 'tech', '/templates/modern-tech-preview.png', '/templates/modern-tech.docx', 0, true, 95, true),
('Creative Designer Resume', 'creative-designer-resume', 'Stand out with this creative template', 'creative', '/templates/creative-preview.png', '/templates/creative.docx', 0, true, 92, true),
('Executive Manager Resume', 'executive-manager-resume', 'Professional template for managers and executives', 'executive', '/templates/executive-preview.png', '/templates/executive.docx', 0, true, 98, true);
