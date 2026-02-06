
import { Job, Resume, User, TrackerItem } from "../lib/types";

export const MOCK_USER: User = {
    id: "u_123",
    name: "Alex Dev",
    email: "alex@example.com",
    plan: "free",
};

export const MOCK_RESUME: Resume = {
    id: "r_123",
    fileName: "alex_dev_2026.pdf",
    uploadedAt: new Date().toISOString(),
    extractedSummary: "Senior Frontend Engineer with 5 years of experience in React and TypeScript.",
    score: 72,
    subscores: {
        formatting: 85,
        keywords: 60,
        impact: 65,
        clarity: 78,
    },
    topFixes: [
        "Add more quantifiable metrics to your 'Software Engineer' role.",
        "Include 'Next.js' and 'Tailwind CSS' in your skills section.",
        "Fix consistent date formatting in Experience section.",
    ],
    improvedBullets: [],
};

const LOCATIONS = ["San Francisco, CA", "New York, NY", "Austin, TX", "Remote", "London, UK"];
const TITLES = ["Frontend Engineer", "Full Stack Developer", "UI/UX Engineer", "React Developer", "Software Engineer II"];
const COMPANIES = ["TechFlow", "DataScale", "Cloudify", "NextGen", "StartUp Inc"];

export const MOCK_JOBS: Job[] = Array.from({ length: 20 }).map((_, i) => ({
    id: `j_${i}`,
    title: TITLES[i % TITLES.length],
    company: COMPANIES[i % COMPANIES.length],
    location: i % 4 === 0 ? "Remote" : LOCATIONS[i % LOCATIONS.length],
    isRemote: i % 4 === 0,
    postedAt: new Date(Date.now() - i * 86400000).toISOString(),
    url: "https://example.com/job",
    matchScore: 60 + Math.floor(Math.random() * 35), // 60-95
    whyMatched: ["Matches your 'React' skill", "Good location match"],
    description: "We are looking for a talented engineer to join our team...",
    seniority: i % 3 === 0 ? "Senior" : "Mid",
}));

export const MOCK_TRACKER: TrackerItem[] = [
    {
        jobId: "j_0",
        status: "saved",
        notes: "Looks interesting, need to check tech stack."
    },
    {
        jobId: "j_1",
        status: "applied",
        appliedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    },
    {
        jobId: "j_2",
        status: "interview",
        appliedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
        notes: "First round went well."
    }
];
