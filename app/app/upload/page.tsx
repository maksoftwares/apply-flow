
"use client";

import { useAnalyzeResume } from "@/hooks/use-api";
import { UploadCloud, FileText, X, Loader2 } from "lucide-react";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function UploadPage() {
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const analyzeResume = useAnalyzeResume();
    const router = useRouter();

    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragging(true);
        } else if (e.type === "dragleave") {
            setIsDragging(false);
        }
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const droppedFile = e.dataTransfer.files[0];
            if (droppedFile.type === "application/pdf" || droppedFile.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
                setFile(droppedFile);
            } else {
                toast.error("Please upload a PDF or DOCX file");
            }
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleAnalyze = () => {
        if (!file) return;

        analyzeResume.mutate(file, {
            onSuccess: () => {
                router.push("/app/resume");
            }
        });
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Upload Resume</h1>
                <p className="text-muted-foreground mt-2">
                    Upload your existing resume to get an AI analysis and instant improvements.
                </p>
            </div>

            {!file ? (
                <div
                    className={cn(
                        "border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center transition-colors cursor-pointer",
                        isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50"
                    )}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById("file-upload")?.click()}
                >
                    <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        accept=".pdf,.docx"
                        onChange={handleChange}
                    />
                    <div className="bg-primary/10 p-4 rounded-full mb-4">
                        <UploadCloud className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold">Click to upload or drag and drop</h3>
                    <p className="text-sm text-muted-foreground mt-1">PDF or DOCX (max 5MB)</p>
                </div>
            ) : (
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div className="flex items-center gap-4">
                            <div className="bg-primary/10 p-2 rounded-lg">
                                <FileText className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <CardTitle className="text-base">{file.name}</CardTitle>
                                <CardDescription>{(file.size / 1024 / 1024).toFixed(2)} MB</CardDescription>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => setFile(null)}>
                            <X className="h-4 w-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <div className="flex justify-end">
                            <Button onClick={handleAnalyze} disabled={analyzeResume.isPending}>
                                {analyzeResume.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {analyzeResume.isPending ? "Analyzing..." : "Analyze Resume"}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
