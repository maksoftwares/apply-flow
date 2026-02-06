
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "./sidebar";

export function MobileNav() {
    const pathname = usePathname();

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background md:hidden">
            <nav className="flex h-16 items-center justify-around">
                {NAV_ITEMS.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link key={item.href} href={item.href} className="flex min-w-[3.5rem] flex-col items-center justify-center p-2 text-xs">
                            <item.icon className={cn("mb-1 h-5 w-5", isActive ? "text-primary" : "text-muted-foreground")} />
                            <span className={cn(isActive ? "font-medium text-foreground" : "text-muted-foreground")}>
                                {item.label}
                            </span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
