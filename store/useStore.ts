import { create } from "zustand";
import {
  Project,
  Publication,
  Insight,
  SiteConfig,
  ExperienceItem,
  Testimonial,
} from "../types";
import { db } from "../services/db";
import { analytics } from "../services/analytics";

interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

interface AppState {
  projects: Project[];
  publications: Publication[];
  insights: Insight[];
  experiences: ExperienceItem[];
  testimonials: Testimonial[];
  config: SiteConfig | null;
  isLoading: boolean;
  isAdminOpen: boolean;
  isLoggedIn: boolean;

  isHandScrollActive: boolean;
  toggleHandScroll: () => void;

  fetchData: () => Promise<void>;
  addProject: (project: Project) => Promise<void>;
  setProjects: (projects: Project[]) => void;
  addPublication: (publication: Publication) => Promise<void>;
  setPublications: (publications: Publication[]) => void;
  addInsight: (insight: Insight) => Promise<void>;
  setExperiences: (exps: ExperienceItem[]) => void;
  setTestimonials: (tests: Testimonial[]) => void;
  updateConfig: (config: SiteConfig) => void;

  openAdmin: () => void;
  closeAdmin: () => void;
  login: (password: string) => boolean;
  logout: () => void;

  modelViewerUrl: string | null;
  openModelViewer: (url: string) => void;
  closeModelViewer: () => void;

  isResumeOpen: boolean;
  openResume: () => void;
  closeResume: () => void;

  toasts: ToastMessage[];
  addToast: (message: string, type?: "success" | "error" | "info") => void;
  removeToast: (id: string) => void;

  isSoundEnabled: boolean;
  toggleSound: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  projects: [],
  publications: [],
  insights: [],
  experiences: [],
  testimonials: [],
  config: null,
  isLoading: true,
  toasts: [],
  isAdminOpen: false,
  isLoggedIn: false,

  isHandScrollActive: false,
  toggleHandScroll: () =>
    set((state) => ({ isHandScrollActive: !state.isHandScrollActive })),

  fetchData: async () => {
    set({ isLoading: true });
    try {
      const [
        projects,
        publications,
        insights,
        config,
        experiences,
        testimonials,
      ] = await Promise.all([
        db.getProjects(),
        db.getPublications(),
        db.getInsights(),
        db.getConfig(),
        db.getExperiences(),
        db.getTestimonials(),
      ]);
      set({
        projects,
        publications,
        insights,
        config,
        experiences,
        testimonials,
        isLoading: false,
      });
    } catch (error) {
      console.error("Critical Failure: Local Database Unreachable", error);
      get().addToast("Local DB Link Failure", "error");
      set({ isLoading: false });
    }
  },

  updateConfig: (config) => {
    db.setConfig(config);
    set({ config });
    analytics.spikeLoad(15);
    get().addToast("Site Integrity Syncing", "info");
  },

  setExperiences: (exps) => {
    db.setExperiences(exps);
    set({ experiences: exps });
  },

  setTestimonials: (tests) => {
    db.setTestimonials(tests);
    set({ testimonials: tests });
  },

  setProjects: (projs) => {
    db.setProjects(projs);
    set({ projects: projs });
  },

  setPublications: (pubs) => {
    db.setPublications(pubs);
    set({ publications: pubs });
  },

  addProject: async (project) => {
    const newProject = await db.addProject(project);
    set((state) => ({ projects: [newProject, ...state.projects] }));
    get().addToast("Neural Node Initialized", "success");
  },

  addPublication: async (publication) => {
    const newPub = await db.addPublication(publication);
    set((state) => ({ publications: [newPub, ...state.publications] }));
    get().addToast("Academic Signal Published", "success");
  },

  addInsight: async (insight) => {
    const newInsight = await db.addInsight(insight);
    set((state) => ({ insights: [newInsight, ...state.insights] }));
    get().addToast("R&D Logic Committed", "success");
  },

  openAdmin: () => set({ isAdminOpen: true }),
  closeAdmin: () => set({ isAdminOpen: false }),
  login: (password) => {
    if (password === "Awais") {
      set({ isLoggedIn: true });
      get().addToast("Neural Gate Unsealed", "success");
      analytics.spikeLoad(50);
      return true;
    }
    get().addToast("Invalid Cipher Key", "error");
    return false;
  },
  logout: () => set({ isLoggedIn: false, isAdminOpen: false }),

  modelViewerUrl: null,
  openModelViewer: (url) => set({ modelViewerUrl: url }),
  closeModelViewer: () => set({ modelViewerUrl: null }),

  isResumeOpen: false,
  openResume: () => set({ isResumeOpen: true }),
  closeResume: () => set({ isResumeOpen: false }),

  addToast: (message, type = "info") => {
    const id = crypto.randomUUID();
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
  },
  removeToast: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

  isSoundEnabled: true,
  toggleSound: () =>
    set((state) => ({ isSoundEnabled: !state.isSoundEnabled })),
}));
