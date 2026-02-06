
import { z } from "zod";

// --- Users ---
export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  plan: z.enum(["free", "premium"]),
});
export type User = z.infer<typeof userSchema>;

// --- Resume ---
export const resumeSchema = z.object({
  id: z.string(),
  fileName: z.string(),
  uploadedAt: z.string(), // ISO Date
  extractedSummary: z.string(),
  score: z.number().min(0).max(100),
  subscores: z.object({
    formatting: z.number().min(0).max(100),
    keywords: z.number().min(0).max(100),
    impact: z.number().min(0).max(100),
    clarity: z.number().min(0).max(100),
  }),
  topFixes: z.array(z.string()),
  improvedBullets: z.array(z.string()),
});
export type Resume = z.infer<typeof resumeSchema>;

// --- Jobs ---
export const jobSchema = z.object({
  id: z.string(),
  title: z.string(),
  company: z.string(),
  location: z.string(),
  isRemote: z.boolean(),
  postedAt: z.string(),
  url: z.string().url(),
  matchScore: z.number().min(0).max(100),
  whyMatched: z.array(z.string()),
  description: z.string(),
  seniority: z.enum(["Entry", "Mid", "Senior", "Lead", "Manager"]).optional(),
});
export type Job = z.infer<typeof jobSchema>;

export type JobFilters = {
    location?: string;
    isRemote?: boolean;
    seniority?: string;
};

// --- Tracker ---
export const trackerStatusSchema = z.enum(["saved", "applied", "interview", "offer", "rejected"]);
export type TrackerStatus = z.infer<typeof trackerStatusSchema>;

export const trackerItemSchema = z.object({
  jobId: z.string(),
  status: trackerStatusSchema,
  appliedAt: z.string().optional(),
  notes: z.string().optional(),
  followUpAt: z.string().optional(),
  followUpDone: z.boolean().optional(),
});
export type TrackerItem = z.infer<typeof trackerItemSchema>;

// --- Usage ---
export const usageSchema = z.object({
  aiUsed: z.number(),
  aiLimit: z.number(),
  jobsViewedToday: z.number(),
  jobsLimit: z.number(),
});
export type Usage = z.infer<typeof usageSchema>;

// --- Cover Letter ---
export type CoverLetterParams = {
    jobId: string;
    tone: "formal" | "friendly";
    length: "short" | "medium";
};
