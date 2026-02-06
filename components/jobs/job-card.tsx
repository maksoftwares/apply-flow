
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Job } from "@/lib/types";
import { Bookmark, Briefcase, ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useUpdateTracker } from "@/hooks/use-api";
import { toast } from "sonner";

export function JobCard({ job }: { job: Job }) {
    const updateTracker = useUpdateTracker();

    const handleSave = (e: React.MouseEvent) => {
        e.preventDefault();
        updateTracker.mutate({ jobId: job.id, updates: { status: "saved" } }, {
            onSuccess: () => toast.success("Job saved to tracker!")
        });
    };

    const handleApply = (e: React.MouseEvent) => {
        e.preventDefault();
        // In real app, this might open a modal
        updateTracker.mutate({ jobId: job.id, updates: { status: "applied", appliedAt: new Date().toISOString() } }, {
            onSuccess: () => toast.success("Marked as applied!")
        });
    };

    return (
        <Link href={`/app/jobs/${job.id}`}>
            <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full flex flex-col">
                <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-2">
                        <div>
                            <h3 className="font-semibold text-lg line-clamp-1">{job.title}</h3>
                            <p className="text-sm text-muted-foreground">{job.company}</p>
                        </div>
                        {job.matchScore >= 80 && (
                            <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100/80">
                                {job.matchScore}% Match
                            </Badge>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="pb-3 flex-1">
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Briefcase className="h-3 w-3" /> {job.seniority || "Full-time"}</span>
                    </div>
                    <div className="space-y-1">
                        {job.whyMatched.slice(0, 2).map((reason, i) => (
                            <div key={i} className="flex gap-2 text-xs items-center text-muted-foreground">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary/60 shrink-0" />
                                <span className="line-clamp-1">{reason}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
                <CardFooter className="pt-0 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1" onClick={handleSave}>
                        <Bookmark className="mr-2 h-3 w-3" /> Save
                    </Button>
                    <Button size="sm" className="flex-1" onClick={handleApply}>
                        Applied
                    </Button>
                </CardFooter>
            </Card>
        </Link>
    );
}
