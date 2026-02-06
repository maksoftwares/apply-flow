"use client";

import { Sidebar } from "@/components/common/sidebar";
import { MobileNav } from "@/components/common/mobile-nav";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        const auth = localStorage.getItem("af_isAuthenticated");
        if (!auth) {
            router.push("/auth/sign-in");
        } else {
            setIsAuthorized(true);
        }
    }, [router]);

    if (!isAuthorized) {
        return null; // or a loading spinner
    }
    return (
        <div className="flex min-h-screen bg-muted/20">
            <Sidebar />
            <main className="flex-1 pb-20 md:pb-0 relative overflow-y-auto h-screen">
                <div className="p-4 md:p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
            <MobileNav />
        </div>
    );
}
