// Updated implementation for application types.
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  sourceUrl?: string;
  modelUrl?: string;
  category: 'UI/UX Design' | 'Books' | 'Fullstack' | 'Problem Solving' | 'Deployed Website';
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  pdfUrl: string;
  summary: string;
}

export interface Insight {
  id: string;
  title: string;
  content: string;
  date: string;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  type: 'education' | 'research';
  title: string;
  organization: string;
  date: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  facebook?: string;
  instagram?: string;
}

export interface SiteConfig {
  siteName: string;
  heroTitle: string;
  heroSubtitle: string;
  heroBio: string;
  aboutBio: string;
  features: Feature[];
  socialLinks: SocialLinks;
}