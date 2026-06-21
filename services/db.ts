import { Project, Publication, Insight, SiteConfig, ExperienceItem, Testimonial } from '../types';
import { mockProjects, mockInsights } from '../data/mockData';

const DB_KEY = 'awais_ali_portfolio_db_v1';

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
    heroSubtitle: 'SOFTWARE ENGINEERING',
    heroBio: 'Software engineering student and builder from Faisalabad/Lahore, focused on turning practical ideas into clean, useful digital products.',
    aboutBio: 'I am Awais Ali, a software engineering learner and developer building projects across modern web interfaces, full-stack systems, and practical problem solving.',
    features: [
        { id: 'f1', title: 'Software Engineering', description: 'Building reliable applications with clean structure, readable code, and practical user-focused workflows.' },
        { id: 'f2', title: 'Full-Stack Development', description: 'Working across frontend interfaces, backend logic, data flow, and deployment-ready project architecture.' },
        { id: 'f3', title: 'Continuous Learning', description: 'Growing through hands-on projects, technical problem solving, and disciplined improvement as an engineer.' }
    ],
    socialLinks: {
        github: 'https://github.com/awais-sufi',
        linkedin: '',
        twitter: '',
        facebook: '',
        instagram: ''
    }
};

const initialExperiences: ExperienceItem[] = [
    { id: 'e3', type: 'education', title: 'Software Engineering', organization: 'Academic Program', date: 'Present', description: 'Studying software engineering fundamentals while building practical projects and strengthening development workflows.' },
    { id: 'e2', type: 'research', title: 'Independent Project Practice', organization: 'Self Directed', date: 'Present', description: 'Exploring frontend, full-stack development, problem solving, and portfolio-grade product design through hands-on work.' },
    { id: 'e1', type: 'education', title: 'Technical Foundation', organization: 'Faisalabad / Lahore', date: 'Ongoing', description: 'Developing core engineering skills with a focus on consistency, clean implementation, and real-world usefulness.' }
];

const initialTestimonials: Testimonial[] = [
    { id: 't1', name: 'Add Reference', role: 'Mentor / Client', company: 'Your Network', text: 'Add a real testimonial here when you are ready.' }
];

const initialPublications: Publication[] = [
    {
        id: 'pub-book-gamma',
        title: 'Awais Ali Portfolio Notes',
        authors: ['Awais Ali'],
        journal: 'Personal Portfolio',
        year: 2026,
        pdfUrl: '#',
        summary: 'A placeholder publication entry. Replace this with a real article, book, PDF, or project write-up from the admin panel.'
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
