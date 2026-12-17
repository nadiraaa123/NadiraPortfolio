export type ProjectCategory = 'All' | 'Data Analyst' | 'Data Analysis' | 'Data Science' | 'Data Engineering' | 'Web Dev' | 'UI/UX Design' | 'Business/System Analysis' | 'Business & System Analysis';

export interface Metric {
  label: string;
  value: string;
  change?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Data Analysis' | 'Data Science' | 'Data Engineering'| 'Web Dev' | 'UI/UX Design' | 'Business & System Analysis' | string;
  extraCategories?: string[]; // also list the project under these filter categories
  tags: string[];
  description: string;
  fullStory?: string;
  image: string;
  metrics?: Metric[];
  keyInsights?: string[];
  toolsUsed: string[];
  liveUrl?: string;
  liveLabel?: string;   // button text for liveUrl; defaults to "Live Dashboard"
  githubUrl?: string;
  featured?: boolean;
  chartData?: { name: string; value: number; benchmark?: number }[];
  // NEW (optional): only rendered when present
  pdfUrl?: string;      // project report/deck, previewed in the modal
  datasetUrl?: string;  // downloadable dataset
  date?: string;
  dataNote?: string;
  downloads?: { label: string; href: string; icon?: string; download?: boolean }[];
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  companyLogo?: string;
  period: string;
  type: string; // e.g. "Full-time", "Internship", "Freelance"
  location: string;
  description: string;
  achievements: string[];
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  gpa: string;
  honors?: string;
  description: string;
  relevantCoursework: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
  badgeColor: string;
  verifyUrl?: string;
  certificatePdfUrl?: string;
  certificateImageUrl?: string;
  summary?: string;
  // NEW (optional): certificate tab. Missing = 'training' (Training & Competency)
  certType?: 'training' | 'competition';
  // NEW (optional): photos/videos shown under "Skills & Topics Covered"
  documentation?: { type: 'image' | 'video'; src: string; caption?: string }[];
  // NEW (optional): bullet points shown under the summary (e.g. a competition case breakdown)
  highlights?: string[];
}

export interface OrganizationItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  keyContributions: string[];
  images?: string[];
  type?: string;
  location?: string;
}

export interface TechSkillCategory {
  title: string;
  icon: string;
  accentColor: string;
  skills: string[];
}
