

// Fix: Provided full implementation for mock data.
import { Project, Publication, Insight } from '../types';

export const mockProjects: Project[] = [
  {
    id: 'live-zazpk',
    title: 'ZAZPK E-commerce Website',
    description: 'Responsive e-commerce and business website built for a live client project, focused on product presentation, clean navigation, mobile-friendly layouts, and production-ready visual consistency.',
    tags: ['Next.js', 'NestJS', 'Tailwind CSS', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop',
    liveUrl: 'https://zazpk.com',
    category: 'Fullstack'
  },
  {
    id: 'live-asim-textile',
    title: 'Asim Textile Business Website',
    description: 'Professional textile business website with structured company sections, product/service presentation, responsive layouts, and clean branding for desktop, tablet, and mobile screens.',
    tags: ['Payload CMS', 'Next.js', 'Tailwind CSS', 'SQLite'],
    imageUrl: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=2070&auto=format&fit=crop',
    liveUrl: 'https://asimtextile.com',
    category: 'Deployed Website'
  },
  {
    id: 'github-3d-animated-portfolio',
    title: '3D Animated Portfolio',
    description: 'A visually rich portfolio experience with a 3D hero section, interactive service showcase, horizontal project gallery, and contact form integration.',
    tags: ['React', 'Three.js', 'Vite', 'Motion', 'EmailJS'],
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop',
    liveUrl: 'https://3d-animated-portfolio-five.vercel.app',
    sourceUrl: 'https://github.com/awais-sufi/3d-animated-portfolio',
    category: 'UI/UX Design'
  },
  {
    id: 'github-afrika',
    title: 'ForAfrika Mission Website',
    description: 'Mission-driven website showcasing programs, stories, and ways to get involved across multiple African countries where humanitarian support is needed.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop',
    liveUrl: 'https://afrika-three.vercel.app',
    sourceUrl: 'https://github.com/awais-sufi/afrika',
    category: 'Deployed Website'
  },
  {
    id: 'github-auth-frontend',
    title: 'JWT Authentication System',
    description: 'Secure authentication project with login, registration, hashed passwords, protected sessions, and client-server integration.',
    tags: ['Next.js', 'Node.js', 'Express', 'JWT', 'MongoDB'],
    imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2070&auto=format&fit=crop',
    liveUrl: 'https://auth-front-end-lovat.vercel.app',
    sourceUrl: 'https://github.com/awais-sufi/auth-frontend',
    category: 'Fullstack'
  },
  {
    id: 'github-task-frontend',
    title: 'Task Management Application',
    description: 'Full-stack task management application with authentication, task creation, updates, deletion, filtering, and secure backend connectivity.',
    tags: ['Next.js', 'Express.js', 'JWT', 'MongoDB', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=2039&auto=format&fit=crop',
    liveUrl: 'https://task-front-end-steel.vercel.app',
    sourceUrl: 'https://github.com/awais-sufi/task-frontend',
    category: 'Fullstack'
  },
  {
    id: 'github-learning-management-platform',
    title: 'Learning Management Platform',
    description: 'MERN-based LMS supporting course creation, student enrollment, progress tracking, authentication, and online learning workflows.',
    tags: ['MERN', 'React', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2032&auto=format&fit=crop',
    sourceUrl: 'https://github.com/awais-sufi/learning-management-platform',
    category: 'Fullstack'
  },
  {
    id: 'github-exchange-crypto',
    title: 'Crypto Exchange Frontend',
    description: 'Modern cryptocurrency exchange frontend with market UI, trading charts, order book layout, and market data presentation.',
    tags: ['Next.js', 'TypeScript', 'Axios', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=2071&auto=format&fit=crop',
    liveUrl: 'https://exchange-crypto-dusky.vercel.app/',
    sourceUrl: 'https://github.com/awais-sufi/exchange-crypto',
    category: 'UI/UX Design'
  },
  {
    id: 'github-user-database-api',
    title: 'User Database API',
    description: 'REST API for user records using Node.js, Express.js, MongoDB, and Mongoose, tested with Postman and structured for backend practice.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Postman'],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2000&auto=format&fit=crop',
    sourceUrl: 'https://github.com/awais-sufi/user-database-api',
    category: 'Problem Solving'
  },
  {
    id: 'github-verdii-react',
    title: 'Verdii React',
    description: 'React web application for finding and booking healthcare and home care services in Denmark with routed pages and responsive UI.',
    tags: ['React', 'React Router', 'Vite', 'JavaScript'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop',
    liveUrl: 'https://verdii-react.vercel.app',
    sourceUrl: 'https://github.com/awais-sufi/verdii-react',
    category: 'Deployed Website'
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
    title: 'What I Build With',
    content: 'My current work focuses on MERN stack, Next.js, NestJS, REST APIs, Supabase, PostgreSQL, MongoDB, SQLite, and responsive frontend systems.',
    date: '2026-06-21T10:00:00Z',
    tags: ['Full Stack', 'Web Development'],
  },
  {
    id: 'ins-2',
    title: 'Production Practice',
    content: 'I have worked on live client and internal projects, building dashboards, onboarding systems, authentication flows, CRUD operations, and API integrations.',
    date: '2026-06-21T10:00:00Z',
    tags: ['Client Projects', 'Dashboards'],
  },
  {
    id: 'ins-3',
    title: 'How I Work',
    content: 'I care about practical problem solving, debugging, clear communication, task ownership, and learning quickly while shipping useful software.',
    date: '2026-06-21T10:00:00Z',
    tags: ['Problem Solving', 'Teamwork'],
  },
];
