
"use client";

import { JobFiltersPanel } from "@/components/jobs/job-filters";
import { JobCard } from "@/components/jobs/job-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useJobs } from "@/hooks/use-api";
import { JobFilters } from "@/lib/types";
import { Filter, Search } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";

export default function JobsPage() {
    const [filters, setFilters] = useState<JobFilters>({});
    const { data: jobs, isLoading } = useJobs(filters);

    return (
        <div className="flex h-[calc(100vh-6rem)] md:h-[calc(100vh-3rem)] overflow-hidden">
            {/* Sidebar Filters (Desktop) */}
            <aside className="hidden w-64 flex-col border-r pr-6 md:flex overflow-y-auto">
                <h2 className="font-semibold mb-4">Filters</h2>
                <JobFiltersPanel filters={filters} setFilters={setFilters} />
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-0 pl-0 md:pl-6">
                <div className="flex items-center gap-4 mb-6">
                    <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search jobs (e.g. React Engineer)..." className="pl-9" />
                    </div>

                    {/* Mobile Filter Sheet */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="md:hidden">
                                <Filter className="h-4 w-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent>
                            <SheetHeader className="mb-4">
                                <SheetTitle>Filters</SheetTitle>
                            </SheetHeader>
                            <JobFiltersPanel filters={filters} setFilters={setFilters} />
                        </SheetContent>
                    </Sheet>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 pb-4">
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {Array.from({ length: 9 }).map((_, i) => (
                                <Skeleton key={i} className="h-[200px] rounded-xl" />
                            ))}
                        </div>
                    ) : jobs?.length === 0 ? (
                        <div className="text-center py-20">
                            <h3 className="text-lg font-semibold">No jobs found</h3>
                            <p className="text-muted-foreground">Try adjusting your filters.</p>
                            <Button variant="link" onClick={() => setFilters({})}>Reset Filters</Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {jobs?.map((job) => (
                                <JobCard key={job.id} job={job} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
