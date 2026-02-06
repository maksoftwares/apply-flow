
"use client";

import { useUser, useUsage } from "@/hooks/use-api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CreditCard, LogOut, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { toast } from "sonner";

export default function SettingsPage() {
    const { data: user } = useUser();
    const { data: usage } = useUsage();

    if (!user || !usage) return <div>Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-8 pb-10">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground mt-2">
                    Manage your account and subscription.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Profile</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarFallback className="text-lg">{user.name.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-semibold text-lg">{user.name}</h3>
                        <p className="text-muted-foreground">{user.email}</p>
                    </div>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="ml-auto">Edit Profile</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Edit Profile</DialogTitle>
                                <DialogDescription>Make changes to your profile here. Click save when you're done.</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">Name</Label>
                                    <Input id="name" defaultValue={user.name} className="col-span-3" />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="email" className="text-right">Email</Label>
                                    <Input id="email" defaultValue={user.email} className="col-span-3" />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button onClick={() => {
                                    toast.success("Profile updated successfully!");
                                    // In a real app we would mutate here
                                }}>Save changes</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>

            <Card className="overflow-hidden border-0 shadow-md">
                <CardHeader className="p-6 pb-2">
                    <div className="flex justify-between items-start">
                        <div className="space-y-1">
                            <CardTitle>Subscription Plan</CardTitle>
                            <CardDescription>You are currently on the {user.plan} plan.</CardDescription>
                        </div>
                        <Badge variant={user.plan === "premium" ? "default" : "secondary"} className="capitalize mt-1">
                            {user.plan}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="p-6 pt-2 space-y-6">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>AI Generations Used</span>
                            <span className="text-muted-foreground">{usage.aiUsed} / {usage.aiLimit}</span>
                        </div>
                        <Progress value={(usage.aiUsed / usage.aiLimit) * 100} />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Daily Job Views</span>
                            <span className="text-muted-foreground">{usage.jobsViewedToday} / {usage.jobsLimit}</span>
                        </div>
                        <Progress value={(usage.jobsViewedToday / usage.jobsLimit) * 100} />
                    </div>
                </CardContent>
                <CardFooter className="bg-muted/50 p-6 flex justify-between items-center -mx-px -mb-px rounded-b-xl border-t">
                    <p className="text-sm text-muted-foreground">Reset billing cycle on Mar 1, 2026</p>
                    <Link href="/app/pricing">
                        <Button>
                            <CreditCard className="mr-2 h-4 w-4" /> Upgrade Plan
                        </Button>
                    </Link>
                </CardFooter>
            </Card>

            <Card className="border-red-200">
                <CardHeader>
                    <CardTitle className="text-red-600 flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5" /> Danger Zone
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                        Permanently delete your account and all of your content.
                    </p>
                    <Button variant="destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Delete Account
                    </Button>
                </CardContent>
            </Card>

            <div className="flex justify-center">
                <Link href="/">
                    <Button variant="ghost" className="text-muted-foreground">
                        <LogOut className="mr-2 h-4 w-4" /> Sign Out
                    </Button>
                </Link>
            </div>
        </div>
    );
}
