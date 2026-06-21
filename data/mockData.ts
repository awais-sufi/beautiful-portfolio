

// Fix: Provided full implementation for mock data.
import { Project, Publication, Insight } from '../types';

export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'Generative Art Engine',
    description: 'An AI-powered engine that creates unique, abstract art based on textual prompts, utilizing diffusion models.',
    tags: ['Generative AI', 'React', 'TypeScript', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1644911221793-f42cf430e7a2?q=80&w=1932&auto=format&fit=crop',
    liveUrl: '#',
    sourceUrl: '#',
    modelUrl: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
    category: 'Fullstack'
  },
  {
    id: 'proj-2',
    title: 'Ethical AI Framework',
    description: 'A tool that analyzes machine learning models for potential bias and provides fairness metrics and explanations.',
    tags: ['Ethical AI', 'Python', 'Flask', 'Data Science'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    sourceUrl: '#',
    category: 'Problem Solving'
  },
  {
    id: 'ux-1',
    title: 'Neural Dashboard UI',
    description: 'A high-fidelity spatial interface for managing distributed intelligence nodes.',
    tags: ['Figma', 'Prototyping', 'Spatial UI'],
    imageUrl: 'https://images.unsplash.com/photo-1581291518655-9523bb995793?q=80&w=2070&auto=format&fit=crop',
    category: 'UI/UX Design'
  },
  {
    id: 'book-link-1',
    title: 'The Modern Path',
    description: 'An interactive manuscript on building with AI, exploring generative design systems.',
    tags: ['Writing', 'AI Ethics', 'Interactivity'],
    imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=2074&auto=format&fit=crop',
    liveUrl: 'https://building-with-ai-the-mod-1io9dlx.gamma.site/',
    category: 'Books'
  },
  {
    id: 'deployed-1',
    title: 'SaaS Platform v2',
    description: 'A production-grade enterprise dashboard deployed with high availability.',
    tags: ['Next.js', 'Vercel', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2026&auto=format&fit=crop',
    liveUrl: '#',
    category: 'Deployed Website'
  },
  {
    id: 'fullstack-2',
    title: 'Distributed Compute Hub',
    description: 'A backend-heavy orchestration layer for distributed machine learning tasks.',
    tags: ['Go', 'Docker', 'Kubernetes'],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2000&auto=format&fit=crop',
    category: 'Fullstack'
  },
  {
    id: 'ux-2',
    title: 'Lumina Design System',
    description: 'A comprehensive design system focusing on glassmorphism and motion tokens.',
    tags: ['Figma', 'React', 'Storybook'],
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070&auto=format&fit=crop',
    category: 'UI/UX Design'
  },
  {
    id: 'ux-book-1',
    title: 'UI/UX Design Architecture',
    description: 'An immersive digital manuscript exploring spatial engineering, luxury design tokens, and high-fidelity interaction logic.',
    tags: ['Interactive', 'Modern Design', 'Spatial UI'],
    imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2024&auto=format&fit=crop',
    liveUrl: '/UI:UX Book.html',
    category: 'UI/UX Design'
  },
  {
    id: 'ps-2',
    title: 'Complexity Reduction Engine',
    description: 'An algorithm suite for simplifying high-dimensional vector spaces for real-time query.',
    tags: ['Algorithms', 'C++', 'Vectors'],
    imageUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=2070&auto=format&fit=crop',
    category: 'Problem Solving'
  }
];

export const mockPublications: Publication[] = [
  {
    id: 'pub-1',
    title: 'Building a Personal Software Engineering Portfolio',
    authors: ['Awais Ali'],
    journal: 'Personal Notes',
    year: 2026,
    pdfUrl: '#',
    summary: 'A placeholder write-up for documenting projects, learning progress, and software engineering practice.'
  },
  {
    id: 'pub-2',
    title: 'Project Development Log',
    authors: ['Awais Ali'],
    journal: 'Personal Notes',
    year: 2026,
    pdfUrl: '#',
    summary: 'A placeholder entry for future project case studies, technical summaries, and deployment notes.'
  },
];

export const mockInsights: Insight[] = [
  {
    id: 'ins-1',
    title: 'The Future of Foundation Models',
    content: 'Foundation models are reshaping the AI landscape. Their ability to adapt to numerous tasks with minimal fine-tuning is a paradigm shift...',
    date: '2023-10-26T10:00:00Z',
    tags: ['LLMs', 'Future Tech'],
  },
  {
    id: 'ins-2',
    title: 'Challenges in Building Explainable AI (XAI)',
    content: 'While powerful, many deep learning models operate as black boxes. The field of XAI aims to make their decisions understandable to humans, which is crucial for trust and accountability.',
    date: '2023-09-15T10:00:00Z',
    tags: ['XAI', 'Ethics'],
  },
  {
    id: 'ins-3',
    title: 'The Role of Synthetic Data in Training Robust Models',
    content: 'Synthetic data generation is becoming a key strategy to overcome data scarcity and privacy concerns, enabling the development of more robust and generalized AI systems.',
    date: '2023-08-01T10:00:00Z',
    tags: ['Data Science', 'MLOps'],
  },
];
