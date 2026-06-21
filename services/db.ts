import { Project, Publication, Insight, SiteConfig, ExperienceItem, Testimonial } from '../types';
import { mockProjects, mockInsights } from '../data/mockData';

const DB_KEY = 'awais_ali_portfolio_db_v2';

interface DatabaseSchema {
    projects: Project[];
    publications: Publication[];
    insights: Insight[];
    experiences: ExperienceItem[];
    testimonials: Testimonial[];
    config: SiteConfig;
    initialized: boolean;
}

const defaultConfig: SiteConfig = {
    siteName: 'AWAIS',
    heroTitle: 'AWAIS ALI',
    heroSubtitle: 'ASSOCIATE SOFTWARE ENGINEER',
    heroBio: 'Associate Software Engineer from Faisalabad with hands-on experience in MERN stack, Next.js, NestJS, Supabase, PostgreSQL, and RESTful API development.',
    aboutBio: 'I build responsive web applications, admin dashboards, authentication systems, CRUD workflows, and live client projects with a practical full-stack engineering mindset.',
    features: [
        { id: 'f1', title: 'MERN & Next.js', description: 'Building responsive full-stack applications with React, Next.js, Node.js, Express, NestJS, and modern UI workflows.' },
        { id: 'f2', title: 'APIs & Databases', description: 'Implementing RESTful APIs, CRUD operations, authentication flows, Supabase, MongoDB, PostgreSQL, and SQLite integrations.' },
        { id: 'f3', title: 'Production Delivery', description: 'Contributing to live client projects with Git/GitHub/GitLab, Jira, Agile workflows, bug fixing, and performance improvements.' }
    ],
    socialLinks: {
        github: 'https://github.com/awais-sufi',
        linkedin: 'https://linkedin.com/in/awaisali-exe1',
        twitter: '',
        facebook: '',
        instagram: ''
    }
};

const initialExperiences: ExperienceItem[] = [
    { id: 'e4', type: 'research', title: 'Associate Software Engineer', organization: 'Exeonic', date: 'Jan 2025 - Apr 2026', description: 'Developed full-stack web applications using MERN stack, Next.js, and NestJS. Built dashboards, onboarding systems, authentication flows, REST APIs, CRUD operations, and client-server integrations for live client and internal projects.' },
    { id: 'e3', type: 'education', title: 'BS in Software Engineering', organization: 'Riphah International University', date: 'Oct 2020 - Nov 2024', description: 'Graduated with GPA 3.01/4.0. Coursework included Programming Fundamentals, OOP, Data Structures and Algorithms, Database Systems, Operating Systems, Web Engineering, and Software Design & Architecture.' },
    { id: 'e2', type: 'research', title: 'React Native Practice', organization: 'Mobile Development', date: '2025 - 2026', description: 'Gained hands-on experience in React Native screens, navigation, secure storage concepts, and API integration for mobile app workflows.' },
    { id: 'e1', type: 'research', title: 'Full-Stack Project Portfolio', organization: 'GitHub / Personal Projects', date: 'Ongoing', description: 'Built and deployed projects across authentication, task management, e-commerce, LMS, APIs, dashboards, portfolio websites, and responsive frontend applications.' }
];

const initialTestimonials: Testimonial[] = [
    { id: 't1', name: 'Add Reference', role: 'Mentor / Client', company: 'Your Network', text: 'Add a real testimonial here when you are ready.' }
];

const initialPublications: Publication[] = [
    {
        id: 'pub-cv',
        title: 'Awais Ali CV',
        authors: ['Awais Ali'],
        journal: 'Professional Resume',
        year: 2026,
        pdfUrl: '/awais-ali-cv.pdf',
        summary: 'Professional CV covering full-stack development experience, education, live projects, technical stack, and soft skills.'
    },
    {
        id: 'pub-live-projects',
        title: 'Live Client Project Notes',
        authors: ['Awais Ali'],
        journal: 'Portfolio Case Studies',
        year: 2026,
        pdfUrl: '#projects',
        summary: 'Project notes for ZAZPK and Asim Textile, covering responsive UI, business website structure, production readiness, and full-stack tooling.'
    }
];

const initialState: DatabaseSchema = {
    projects: mockProjects,
    publications: initialPublications,
    insights: mockInsights,
    experiences: initialExperiences,
    testimonials: initialTestimonials,
    config: defaultConfig,
    initialized: true
};

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

class DatabaseService {
    private getData(): DatabaseSchema {
        if (typeof window === 'undefined') return initialState;
        const data = localStorage.getItem(DB_KEY);
        if (!data) {
            this.saveData(initialState);
            return initialState;
        }
        try {
            return JSON.parse(data);
        } catch (e) {
            return initialState;
        }
    }

    private saveData(data: DatabaseSchema) {
        if (typeof window !== 'undefined') {
            localStorage.setItem(DB_KEY, JSON.stringify(data));
        }
    }

    async getConfig(): Promise<SiteConfig> {
        await delay(20);
        return this.getData().config;
    }

    async setConfig(config: SiteConfig): Promise<SiteConfig> {
        const data = this.getData();
        data.config = config;
        this.saveData(data);
        return config;
    }

    async getExperiences(): Promise<ExperienceItem[]> {
        return this.getData().experiences;
    }

    async setExperiences(experiences: ExperienceItem[]): Promise<ExperienceItem[]> {
        const data = this.getData();
        data.experiences = experiences;
        this.saveData(data);
        return experiences;
    }

    async getTestimonials(): Promise<Testimonial[]> {
        return this.getData().testimonials;
    }

    async setTestimonials(testimonials: Testimonial[]): Promise<Testimonial[]> {
        const data = this.getData();
        data.testimonials = testimonials;
        this.saveData(data);
        return testimonials;
    }

    async getProjects(): Promise<Project[]> {
        return this.getData().projects;
    }

    async setProjects(projects: Project[]): Promise<Project[]> {
        const data = this.getData();
        data.projects = projects;
        this.saveData(data);
        return projects;
    }

    async getPublications(): Promise<Publication[]> {
        return this.getData().publications;
    }

    async setPublications(publications: Publication[]): Promise<Publication[]> {
        const data = this.getData();
        data.publications = publications;
        this.saveData(data);
        return publications;
    }

    async getInsights(): Promise<Insight[]> {
        return this.getData().insights;
    }

    async addPublication(publication: Publication): Promise<Publication> {
        const data = this.getData();
        const newPublication = { ...publication, id: crypto.randomUUID() };
        data.publications.unshift(newPublication);
        this.saveData(data);
        return newPublication;
    }

    async addInsight(insight: Insight): Promise<Insight> {
        const data = this.getData();
        const newInsight = { ...insight, id: crypto.randomUUID() };
        data.insights.unshift(newInsight);
        this.saveData(data);
        return newInsight;
    }

    async addProject(project: Project): Promise<Project> {
        const data = this.getData();
        const newProject = { ...project, id: crypto.randomUUID() };
        data.projects.unshift(newProject);
        this.saveData(data);
        return newProject;
    }
}

export const db = new DatabaseService();
