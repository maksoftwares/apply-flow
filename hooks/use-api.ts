
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { JobFilters, TrackerItem, CoverLetterParams } from "../lib/types";
import { toast } from "sonner";

// User & Usage
export function useUser() {
    return useQuery({ queryKey: ["user"], queryFn: api.getUser });
}

export function useUsage() {
    return useQuery({ queryKey: ["usage"], queryFn: api.getUsage });
}

// Resume
export function useResume() {
    return useQuery({ queryKey: ["resume"], queryFn: api.getResume });
}

export function useAnalyzeResume() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: api.analyzeResume,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["resume"] });
            toast.success("Resume analyzed successfully!");
        },
        onError: () => toast.error("Failed to analyze resume"),
    });
}

export function useImproveBullets() {
    return useMutation({
        mutationFn: api.improveBullets
    });
}

// Jobs
export function useJobs(filters: JobFilters) {
    return useQuery({
        queryKey: ["jobs", filters],
        queryFn: () => api.getJobs(filters)
    });
}

export function useJob(id: string) {
    return useQuery({
        queryKey: ["job", id],
        queryFn: () => api.getJob(id),
        enabled: !!id
    });
}

// Tracker
export function useTracker() {
    return useQuery({ queryKey: ["tracker"], queryFn: api.getTracker });
}

export function useUpdateTracker() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ jobId, updates }: { jobId: string; updates: Partial<TrackerItem> }) =>
            api.updateTracker(jobId, updates),

        onMutate: async ({ jobId, updates }) => {
            // Cancel any outgoing refetches (so they don't overwrite our optimistic update)
            await queryClient.cancelQueries({ queryKey: ["tracker"] });

            // Snapshot the previous value
            const previousTracker = queryClient.getQueryData<TrackerItem[]>(["tracker"]);

            // Optimistically update to the new value
            if (previousTracker) {
                queryClient.setQueryData<TrackerItem[]>(["tracker"], (old) => {
                    if (!old) return [];
                    const index = old.findIndex(item => item.jobId === jobId);
                    if (index === -1) {
                        // New item case (shouldn't happen in drag, but handled)
                        return [...old, { jobId, status: "saved", ...updates } as TrackerItem];
                    }
                    // Update existing
                    const newTracker = [...old];
                    newTracker[index] = { ...newTracker[index], ...updates };
                    return newTracker;
                });
            }

            // Return a context object with the snapshotted value
            return { previousTracker };
        },

        // If the mutation fails, use the context returned from onMutate to roll back
        onError: (err, newTodo, context) => {
            if (context?.previousTracker) {
                queryClient.setQueryData(["tracker"], context.previousTracker);
            }
            toast.error("Failed to save changes");
        },

        // Always refetch after error or success:
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["tracker"] });
        },
    });
}

// AI
export function useGenerateCoverLetter() {
    return useMutation({
        mutationFn: api.generateCoverLetter,
        onSuccess: () => toast.success("Cover letter generated!")
    });
}
