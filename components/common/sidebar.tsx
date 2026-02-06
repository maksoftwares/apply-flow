
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    UploadCloud,
    Briefcase,
    KanbanSquare,
    Settings,
    LogOut,
    UserCircle
} from "lucide-react";

export const NAV_ITEMS = [
    { label: "Upload", href: "/app/upload", icon: UploadCloud },
    { label: "Resume", href: "/app/resume", icon: LayoutDashboard },
    { label: "Jobs", href: "/app/jobs", icon: Briefcase },
    { label: "Tracker", href: "/app/tracker", icon: KanbanSquare },
    { label: "Settings", href: "/app/settings", icon: Settings },
];

import { useUser } from "@/hooks/use-api";
import { Skeleton } from "@/components/ui/skeleton";
import { ModeToggle } from "@/components/mode-toggle";

export function Sidebar() {
    const pathname = usePathname();
    const { data: user, isLoading } = useUser();

    return (
        <div className="hidden h-screen w-64 flex-col border-r bg-background px-4 py-6 md:flex">
            <div className="mb-8 flex items-center justify-between px-2">
                <div className="flex items-center">
                    <Briefcase className="mr-2 h-6 w-6 text-primary" />
                    <span className="text-xl font-bold tracking-tight">ApplyFlow</span>
                </div>
                <ModeToggle />
            </div>

            <nav className="flex-1 space-y-1">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link key={item.href} href={item.href}>
                            <Button
                                variant={isActive ? "secondary" : "ghost"}
                                className={cn("w-full justify-start", isActive && "bg-secondary")}
                            >
                                <item.icon className="mr-2 h-4 w-4" />
                                {item.label}
                            </Button>
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t pt-4">
                <div className="flex items-center px-4 py-2">
                    <UserCircle className="h-8 w-8 text-muted-foreground mr-2" />
                    <div className="text-sm">
                        {isLoading ? (
                            <div className="space-y-1">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-3 w-16" />
                            </div>
                        ) : (
                            <>
                                <p className="font-medium line-clamp-1">{user?.name || "Guest"}</p>
                                <p className="text-xs text-muted-foreground capitalize">{user?.plan || "Free"} Plan</p>
                            </>
                        )}
                    </div>
                </div>
                <Button
                    variant="ghost"
                    className="mt-2 w-full justify-start text-muted-foreground"
                    onClick={() => {
                        localStorage.removeItem("af_isAuthenticated");
                        window.location.href = "/";
                    }}
                >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                </Button>
            </div>
        </div>
    );
}
