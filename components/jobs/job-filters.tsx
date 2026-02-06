
"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { JobFilters } from "@/lib/types";

interface FiltersProps {
    filters: JobFilters;
    setFilters: (filters: JobFilters) => void;
}

export function JobFiltersPanel({ filters, setFilters }: FiltersProps) {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Label>Location</Label>
                <Select
                    value={filters.location || "All"}
                    onValueChange={(val) => setFilters({ ...filters, location: val === "All" ? undefined : val })}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Locations</SelectItem>
                        <SelectItem value="San Francisco">San Francisco, CA</SelectItem>
                        <SelectItem value="New York">New York, NY</SelectItem>
                        <SelectItem value="London">London, UK</SelectItem>
                        <SelectItem value="Remote">Remote</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label>Seniority</Label>
                <Select
                    value={filters.seniority || "All"}
                    onValueChange={(val) => setFilters({ ...filters, seniority: val === "All" ? undefined : val })}
                >
                    <SelectTrigger>
                        <SelectValue placeholder="All Levels" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="All">All Levels</SelectItem>
                        <SelectItem value="Entry">Entry Level</SelectItem>
                        <SelectItem value="Mid">Mid Level</SelectItem>
                        <SelectItem value="Senior">Senior</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex items-center space-x-2">
                <Checkbox
                    id="remote"
                    checked={filters.isRemote || false}
                    onCheckedChange={(checked) => setFilters({ ...filters, isRemote: checked as boolean })}
                />
                <Label htmlFor="remote">Remote only</Label>
            </div>
        </div>
    );
}
