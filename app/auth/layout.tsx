
import { Briefcase } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-4">
            <Link href="/" className="mb-8 flex items-center gap-2">
                <Briefcase className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold">ApplyFlow</span>
            </Link>
            <div className="w-full max-w-md space-y-8 rounded-xl bg-background p-8 shadow-sm border">
                {children}
            </div>
        </div>
    );
}
