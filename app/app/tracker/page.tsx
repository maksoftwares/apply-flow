
"use client";

import KanbanBoard from "@/components/tracker/kanban-board";


export default function TrackerPage() {
    return (
        <div className="h-[calc(100vh-6rem)] flex flex-col">
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Application Tracker</h1>
                <p className="text-muted-foreground mt-2">
                    Visualize and manage your job search pipeline.
                </p>
            </div>
            <div className="flex-1 min-h-0">
                <KanbanBoard />
            </div>
        </div>
    );
}
