
import { Job, JobFilters, Resume, TrackerItem, User, Usage, CoverLetterParams } from "./types";
import { MOCK_JOBS, MOCK_RESUME, MOCK_TRACKER, MOCK_USER } from "../mocks/data";

const LATENCY_MS = 800;

// Helper to simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to access LocalStorage safely (client-side only)
const getStorage = <T>(key: string, initialValue: T): T => {
    if (typeof window === "undefined") return initialValue;
    const stored = localStorage.getItem(key);
    if (stored) {
        return JSON.parse(stored);
    }
    localStorage.setItem(key, JSON.stringify(initialValue));
    return initialValue;
};

const setStorage = <T>(key: string, value: T) => {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, JSON.stringify(value));
};

export const api = {
    // User
    getUser: async (): Promise<User> => {
        await delay(LATENCY_MS);
        return getStorage<User>("af_user", MOCK_USER);
    },

    getUsage: async (): Promise<Usage> => {
        await delay(LATENCY_MS);
        return getStorage<Usage>("af_usage", {
            aiUsed: 12,
            aiLimit: 50,
            jobsViewedToday: 5,
            jobsLimit: 20
        });
    },

    // Resume
    getResume: async (): Promise<Resume | null> => {
        await delay(LATENCY_MS);
        return getStorage<Resume | null>("af_resume", null); // Start empty to test upload
    },

    analyzeResume: async (file: File): Promise<Resume> => {
        await delay(2000); // Longer delay for "analysis"
        // In a real app we'd parse the file. Here we just return the mock with updated filename
        const newResume = { ...MOCK_RESUME, fileName: file.name, uploadedAt: new Date().toISOString() };
        setStorage("af_resume", newResume);
        return newResume;
    },

    improveBullets: async (role: string): Promise<string[]> => {
        await delay(1500);
        return [
            `Spearheaded the development of a high-traffic ${role} dashboard, improving load times by 40%`,
            `Led a cross-functional team to deliver a scalable ${role} solution, resulting in a 25% revenue increase`,
            `Optimized legacy codebase using modern patterns, reducing technical debt by 30%`
        ];
    },

    // Jobs
    getJobs: async (filters: JobFilters = {}): Promise<Job[]> => {
        await delay(LATENCY_MS);
        let jobs = MOCK_JOBS;

        // Simple mock filtering
        if (filters.isRemote) {
            jobs = jobs.filter(j => j.isRemote);
        }
        if (filters.location && filters.location !== "All") {
            jobs = jobs.filter(j => j.location.includes(filters.location!));
        }
        if (filters.seniority && filters.seniority !== "All") {
            jobs = jobs.filter(j => j.seniority === filters.seniority);
        }

        return jobs;
    },

    getJob: async (id: string): Promise<Job | undefined> => {
        await delay(LATENCY_MS);
        return MOCK_JOBS.find((j) => j.id === id);
    },

    // Tracker
    getTracker: async (): Promise<TrackerItem[]> => {
        await delay(LATENCY_MS);
        return getStorage<TrackerItem[]>("af_tracker", MOCK_TRACKER);
    },

    updateTracker: async (jobId: string, updates: Partial<TrackerItem>): Promise<TrackerItem[]> => {
        await delay(500);
        const tracker = getStorage<TrackerItem[]>("af_tracker", MOCK_TRACKER);
        const existingIndex = tracker.findIndex(t => t.jobId === jobId);

        if (existingIndex >= 0) {
            tracker[existingIndex] = { ...tracker[existingIndex], ...updates };
        } else {
            // Add new
            tracker.push({ jobId, status: "saved", ...updates });
        }

        setStorage("af_tracker", tracker);
        return tracker;
    },

    // AI
    generateCoverLetter: async ({ tone, length }: CoverLetterParams): Promise<string> => {
        await delay(2500);
        const adjective = tone === "formal" ? "esteemed" : "awesome";
        const lenStr = length === "short" ? "Briefly," : "In detail,";
        return `${lenStr} I am writing to express my interest in this role. I have been following your company's work and believe my skills would be a great fit for your ${adjective} team.\n\n[AI Generated Content Placeholder]`;
    }
};
