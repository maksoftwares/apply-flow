
"use client";

import { useImproveBullets, useResume } from "@/hooks/use-api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle, AlertCircle, Wand2, Copy, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export default function ResumePage() {
    const { data: resume, isLoading } = useResume();
    const improveBullets = useImproveBullets();
    const [role, setRole] = useState("Frontend Engineer");

    if (isLoading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-12 w-48" />
                <Skeleton className="h-[200px] w-full" />
                <div className="grid gap-4 md:grid-cols-4">
                    <Skeleton className="h-32" />
                    <Skeleton className="h-32" />
                    <Skeleton className="h-32" />
                    <Skeleton className="h-32" />
                </div>
            </div>
        );
    }

    if (!resume) {
        return (
            <div className="text-center py-12">
                <h2 className="text-xl font-semibold">No resume found</h2>
                <p className="text-muted-foreground">Please upload a resume first.</p>
            </div>
        );
    }

    const handleGenerateBullets = () => {
        improveBullets.mutate(role, {
            onSuccess: () => {
                toast.success("Bullets generated!");
            }
        });
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Resume Score</h1>
                    <p className="text-muted-foreground mt-1">Analysis for {resume.fileName}</p>
                </div>
                <div className="text-sm text-muted-foreground">
                    Uploaded {new Date(resume.uploadedAt).toLocaleDateString()}
                </div>
            </div>

            {/* Main Score */}
            <div className="grid gap-6 md:grid-cols-12">
                <Card className="md:col-span-8">
                    <CardHeader>
                        <CardTitle>Overall Score</CardTitle>
                        <CardDescription>Based on ATS best practices</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center gap-8">
                        <div className="relative flex items-center justify-center">
                            <svg className="h-32 w-32 transform -rotate-90">
                                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-muted" />
                                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-primary" strokeDasharray={2 * Math.PI * 60} strokeDashoffset={2 * Math.PI * 60 * (1 - resume.score / 100)} />
                            </svg>
                            <span className="absolute text-3xl font-bold">{resume.score}</span>
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-semibold text-lg">Good job!</h3>
                            <p className="text-muted-foreground text-sm max-w-sm">
                                Your resume is well-structured but could use more impactful metrics.
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Top Fixes */}
                <Card className="md:col-span-4">
                    <CardHeader>
                        <CardTitle>Top Priorities</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {resume.topFixes.map((fix, i) => (
                                <li key={i} className="flex gap-2 text-sm">
                                    <AlertCircle className="h-5 w-5 text-amber-500 shrink-0" />
                                    <span>{fix}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            {/* Subscores */}
            <div className="grid gap-4 md:grid-cols-4">
                {Object.entries(resume.subscores).map(([key, val]) => (
                    <Card key={key}>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium capitalize">{key}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold mb-2">{val}</div>
                            <Progress value={val} className="h-2" />
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Improve Bullets Tool */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Wand2 className="h-5 w-5 text-primary" />
                        AI Bullet Improver
                    </CardTitle>
                    <CardDescription>
                        Generate high-impact bullet points for your experience.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex gap-4">
                        <Select value={role} onValueChange={setRole}>
                            <SelectTrigger className="w-[200px]">
                                <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Frontend Engineer">Frontend Engineer</SelectItem>
                                <SelectItem value="Backend Engineer">Backend Engineer</SelectItem>
                                <SelectItem value="Product Manager">Product Manager</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button onClick={handleGenerateBullets} disabled={improveBullets.isPending}>
                            {improveBullets.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Generate Improvements
                        </Button>
                    </div>

                    {improveBullets.data && (
                        <div className="space-y-3 mt-4 bg-muted/30 p-4 rounded-lg">
                            {improveBullets.data.map((bullet, i) => (
                                <div key={i} className="flex items-start justify-between gap-4 p-3 bg-background border rounded shadow-sm">
                                    <p className="text-sm">{bullet}</p>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => {
                                        navigator.clipboard.writeText(bullet);
                                        toast.success("Copied to clipboard");
                                    }}>
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
