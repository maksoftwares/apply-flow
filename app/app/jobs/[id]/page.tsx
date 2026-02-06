
"use client";

import { useGenerateCoverLetter, useJob, useUpdateTracker } from "@/hooks/use-api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Bookmark, ExternalLink, Copy, CheckCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { TrackerItem } from "@/lib/types";

export default function JobDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const { data: job, isLoading } = useJob(id as string);
    const updateTracker = useUpdateTracker();
    const generateCoverLetter = useGenerateCoverLetter();

    const [tone, setTone] = useState<"formal" | "friendly">("formal");
    const [length, setLength] = useState<"short" | "medium">("medium");

    if (isLoading) return <Skeleton className="h-[500px] w-full" />;
    if (!job) return <div>Job not found</div>;

    const handleSave = () => {
        updateTracker.mutate({ jobId: job.id, updates: { status: "saved" } }, {
            onSuccess: () => toast.success("Job saved!")
        });
    };

    const handleApply = () => {
        updateTracker.mutate({ jobId: job.id, updates: { status: "applied", appliedAt: new Date().toISOString() } }, {
            onSuccess: () => toast.success("Marked as applied!")
        });
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Button variant="ghost" className="pl-0 hover:pl-0 hover:bg-transparent" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to jobs
            </Button>

            <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">{job.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground mt-2">
                        <span>{job.company}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                        <span>•</span>
                        <span>{new Date(job.postedAt).toLocaleDateString()}</span>
                    </div>
                    {job.matchScore >= 80 && (
                        <Badge className="mt-4 bg-green-100 text-green-700 hover:bg-green-100/80 border-0">
                            {job.matchScore}% Match
                        </Badge>
                    )}
                </div>
                <div className="flex gap-2 shrink-0">
                    <Button variant="outline" onClick={handleSave}>
                        <Bookmark className="mr-2 h-4 w-4" /> Save
                    </Button>
                    <Button onClick={handleApply}>
                        Mark Applied
                    </Button>
                    <Button variant="secondary" asChild>
                        <a href={job.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" /> Open
                        </a>
                    </Button>
                </div>
            </div>

            <Tabs defaultValue="description">
                <TabsList>
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="match">Why Matched</TabsTrigger>
                    <TabsTrigger value="cover-letter" className="gap-2">
                        Generate Cover Letter <Badge variant="secondary" className="text-[10px] px-1 py-0 h-4">Beta</Badge>
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="description" className="mt-6">
                    <Card>
                        <CardContent className="pt-6">
                            <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
                                {job.description}
                            </p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="match" className="mt-6">
                    <Card>
                        <CardContent className="pt-6">
                            <ul className="space-y-4">
                                {job.whyMatched.map((reason, i) => (
                                    <li key={i} className="flex gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                                        <span>{reason}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="cover-letter" className="mt-6">
                    <Card>
                        <CardContent className="pt-6 space-y-4">
                            <div className="flex flex-wrap gap-4 p-4 bg-muted/50 rounded-lg">
                                <div className="space-y-1">
                                    <span className="text-sm font-medium">Tone</span>
                                    <Select value={tone} onValueChange={(v: any) => setTone(v)}>
                                        <SelectTrigger className="w-[140px] bg-background">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="formal">Formal</SelectItem>
                                            <SelectItem value="friendly">Friendly</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-1">
                                    <span className="text-sm font-medium">Length</span>
                                    <Select value={length} onValueChange={(v: any) => setLength(v)}>
                                        <SelectTrigger className="w-[140px] bg-background">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="short">Short</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="flex items-end">
                                    <Button
                                        onClick={() => generateCoverLetter.mutate({ jobId: job.id, tone, length })}
                                        disabled={generateCoverLetter.isPending}
                                    >
                                        {generateCoverLetter.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                        Generate
                                    </Button>
                                </div>
                            </div>

                            {generateCoverLetter.data && (
                                <div className="border rounded-lg p-6 bg-background relative group">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                                        onClick={() => {
                                            navigator.clipboard.writeText(generateCoverLetter.data);
                                            toast.success("Copied!");
                                        }}
                                    >
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <p className="whitespace-pre-wrap">{generateCoverLetter.data}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
