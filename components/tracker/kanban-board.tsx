
"use client";

import {
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    DragOverEvent,
    useSensor,
    useSensors,
    MouseSensor,
    TouchSensor,
    KeyboardSensor,
    pointerWithin,
    rectIntersection,
    defaultDropAnimationSideEffects,
    DropAnimation,
    CollisionDetection
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TrackerItem, TrackerStatus } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useJobs, useTracker, useUpdateTracker } from "@/hooks/use-api";
import { useMemo, useState, useEffect } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDroppable } from "@dnd-kit/core";

// Native relative time helper
function getRelativeTime(dateString?: string) {
    if (!dateString) return "";
    const date = new Date(dateString);
    const diff = Date.now() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    return `${days} days ago`;
}

const COLUMNS: { id: TrackerStatus; title: string }[] = [
    { id: "saved", title: "Saved" },
    { id: "applied", title: "Applied" },
    { id: "interview", title: "Interview" },
    { id: "offer", title: "Offer" },
    { id: "rejected", title: "Rejected" },
];

// Custom collision detection strategy
const customCollisionDetection: CollisionDetection = (args) => {
    // Priority 1: Pointer is strictly inside a droppable (best for columns)
    const pointerCollisions = pointerWithin(args);
    if (pointerCollisions.length > 0) {
        return pointerCollisions;
    }
    // Priority 2: Fallback to intersecting rectangle (forgiving)
    return rectIntersection(args);
};

const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
        styles: {
            active: {
                opacity: '0.5',
            },
        },
    }),
};

// Reusable card component
function JobCard({ item, job, onClick, isOverlay, isDragging }: { item: TrackerItem, job: any, onClick?: () => void, isOverlay?: boolean, isDragging?: boolean }) {
    return (
        <Card
            className={cn(
                "relative bg-card hover:border-primary/50 transition-all",
                isOverlay ? "rotate-2 shadow-xl cursor-grabbing" : "cursor-grab hover:shadow-sm",
                isDragging ? "opacity-30" : "opacity-100",
                onClick ? "" : "pointer-events-none" // Overlay shouldn't capture clicks
            )}
            onClick={onClick}
        >
            <CardContent className="p-3">
                <div className="flex justify-between items-start gap-2">
                    <div className="space-y-1 w-full">
                        <h4 className="font-semibold text-sm line-clamp-2 leading-tight">{job?.title || "Unknown Job"}</h4>
                        <p className="text-xs text-muted-foreground line-clamp-1">{job?.company}</p>
                    </div>
                </div>
                <div className="flex justify-between items-center mt-3 text-[10px] text-muted-foreground">
                    <span>{item.appliedAt ? getRelativeTime(item.appliedAt) : "Just now"}</span>
                    {item.followUpAt && <Badge variant="outline" className="text-[10px] h-4 px-1 bg-yellow-50 text-yellow-700 border-yellow-200">Follow up</Badge>}
                </div>
            </CardContent>
        </Card>
    );
}

function SortableItem({ item, job, onClick }: { item: TrackerItem, job: any, onClick: () => void }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
        id: item.jobId,
        data: { item }
    });

    const style = {
        transform: CSS.Translate.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="mb-3 touch-none">
            <JobCard item={item} job={job} onClick={onClick} isDragging={isDragging} />
        </div>
    );
}

function DroppableColumn({ id, title, count, children }: { id: string, title: string, count: number, children: React.ReactNode }) {
    const { setNodeRef, isOver } = useDroppable({ id });

    return (
        <div
            ref={setNodeRef}
            className={cn(
                "w-72 flex-shrink-0 flex flex-col rounded-lg p-2 h-full max-h-[calc(100vh-12rem)] transition-colors",
                isOver ? "bg-accent/50 ring-2 ring-primary/20" : "bg-muted/30"
            )}
        >
            <div className="flex items-center justify-between mb-3 px-2">
                <h3 className="font-semibold text-sm text-foreground/80">{title}</h3>
                <Badge variant="secondary" className="text-xs font-normal text-muted-foreground bg-background">{count}</Badge>
            </div>
            <div className="flex-1 overflow-y-auto px-1 min-h-[100px] scrollbar-thin scrollbar-thumb-muted-foreground/20">
                {children}
            </div>
        </div>
    );
}

export default function KanbanBoard() {
    const { data: trackerItems } = useTracker();
    const { data: jobs } = useJobs({});
    const updateTracker = useUpdateTracker();

    const [activeId, setActiveId] = useState<string | null>(null);
    const [selectedItem, setSelectedItem] = useState<TrackerItem | null>(null);
    const [localItems, setLocalItems] = useState<TrackerItem[]>([]);

    // Sync local state with server state
    useEffect(() => {
        if (trackerItems) {
            setLocalItems(trackerItems);
        }
    }, [trackerItems]);

    // Better sensors setup
    const sensors = useSensors(
        useSensor(MouseSensor, {
            activationConstraint: { distance: 8 } // Slightly higher distance to prevent accidental drags on click
        }),
        useSensor(TouchSensor, {
            activationConstraint: { delay: 250, tolerance: 5 } // Delay for scrolling vs dragging distinction
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates
        })
    );

    const columns = useMemo(() => {
        const cols: Record<string, TrackerItem[]> = {};
        COLUMNS.forEach(c => cols[c.id] = []);
        // Use localItems instead of trackerItems
        localItems.forEach(item => {
            if (cols[item.status]) {
                cols[item.status].push(item);
            }
        });
        return cols;
    }, [localItems]);

    // Compute derived state for overlay
    const activeItem = useMemo(() =>
        localItems.find(t => t.jobId === activeId),
        [activeId, localItems]);

    const activeJob = useMemo(() =>
        jobs?.find(j => j.id === activeItem?.jobId),
        [activeItem, jobs]);

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (event: DragOverEvent) => {
        // Optional: Implement real-time sorting preview if items moved between lists
        // For simplicity, we stick to drop-to-move
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return;

        // Try to identify if dropped on a column or another item
        let newStatus = over.id as TrackerStatus;

        // If dropped on an item, find that item's status
        if (!COLUMNS.some(c => c.id === newStatus)) {
            const overItem = localItems.find(t => t.jobId === over.id);
            if (overItem) {
                newStatus = overItem.status;
            } else {
                return; // Can't determine status
            }
        }

        const currentItem = localItems.find(t => t.jobId === active.id);

        if (currentItem && currentItem.status !== newStatus) {
            // 1. Optimistic Local Update
            setLocalItems(prev => prev.map(item =>
                item.jobId === currentItem.jobId
                    ? { ...item, status: newStatus, appliedAt: (newStatus === "applied" && !item.appliedAt) ? new Date().toISOString() : item.appliedAt }
                    : item
            ));

            // 2. Server Update (Background)
            updateTracker.mutate({
                jobId: currentItem.jobId,
                updates: {
                    status: newStatus,
                    appliedAt: (newStatus === "applied" && !currentItem.appliedAt) ? new Date().toISOString() : currentItem.appliedAt
                }
            });
        }
    };

    // Drawer Logic
    const [notes, setNotes] = useState("");
    const [status, setStatus] = useState<TrackerStatus>("saved");

    const openDrawer = (item: TrackerItem) => {
        setSelectedItem(item);
        setNotes(item.notes || "");
        setStatus(item.status);
    };

    const handleSaveDrawer = () => {
        if (!selectedItem) return;
        updateTracker.mutate({
            jobId: selectedItem.jobId,
            updates: { notes, status }
        }, {
            onSuccess: () => {
                toast.success("Updated!");
                setSelectedItem(null);
            }
        });
    };

    if (!trackerItems || !jobs) return (
        <div className="flex gap-4 overflow-x-auto pb-4 h-full">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-72 h-full bg-muted/20 animate-pulse rounded-lg" />)}
        </div>
    );

    return (
        <div className="h-full flex flex-col">
            <DndContext
                sensors={sensors}
                collisionDetection={customCollisionDetection}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragEnd={handleDragEnd}
            >
                <div className="flex-1 flex gap-4 overflow-x-auto pb-4 h-full items-start">
                    {COLUMNS.map(col => (
                        <DroppableColumn
                            key={col.id}
                            id={col.id}
                            title={col.title}
                            count={columns[col.id]?.length || 0}
                        >
                            <SortableContext
                                id={col.id}
                                items={columns[col.id]?.map(i => i.jobId) || []}
                                strategy={verticalListSortingStrategy}
                            >
                                {columns[col.id]?.map(item => (
                                    <SortableItem
                                        key={item.jobId}
                                        item={item}
                                        job={jobs.find(j => j.id === item.jobId)}
                                        onClick={() => openDrawer(item)}
                                    />
                                ))}
                            </SortableContext>
                        </DroppableColumn>
                    ))}
                </div>

                <DragOverlay dropAnimation={dropAnimation}>
                    {activeItem ? (
                        <div className="w-72">
                            <JobCard
                                item={activeItem}
                                job={activeJob}
                                isOverlay
                            />
                        </div>
                    ) : null}
                </DragOverlay>
            </DndContext>

            <Sheet open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle>Edit Application</SheetTitle>
                        <SheetDescription>Update status and notes</SheetDescription>
                    </SheetHeader>
                    <div className="space-y-6 mt-6">
                        <div className="space-y-2">
                            <Label>Status</Label>
                            <Select value={status} onValueChange={(v) => setStatus(v as TrackerStatus)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {COLUMNS.map(c => <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Notes</Label>
                            <Textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Interview notes, contact names..."
                                rows={8}
                            />
                        </div>
                        <Button onClick={handleSaveDrawer} className="w-full" disabled={updateTracker.isPending}>
                            {updateTracker.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
    );
}
