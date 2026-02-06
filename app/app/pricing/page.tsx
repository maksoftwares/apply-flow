"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { PLANS } from "@/lib/plans"
import { toast } from "sonner"

export default function PricingPage() {
    const router = useRouter()
    const [loading, setLoading] = useState<string | null>(null)

    const handleSubscribe = (planId: string) => {
        setLoading(planId)
        // Simulate payment processing
        setTimeout(() => {
            setLoading(null)
            if (planId === "free") {
                toast.success("Downgraded to Free plan.")
            } else {
                toast.success("Successfully upgraded to " + planId.charAt(0).toUpperCase() + planId.slice(1) + "!")
                // Update user plan in local storage (mock backend)
                const userStr = localStorage.getItem("af_user")
                if (userStr) {
                    const user = JSON.parse(userStr)
                    user.plan = planId
                    localStorage.setItem("af_user", JSON.stringify(user))
                }
            }
            router.push("/app/settings")
        }, 1500)
    }

    return (
        <div className="py-10 px-4 md:px-6 max-w-7xl mx-auto">
            <div className="text-center mb-10 space-y-4">
                <h1 className="text-4xl font-bold tracking-tight">Simple, transparent pricing</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Choose the plan that fits your job hunting needs. Cancel anytime.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {PLANS.map((plan) => (
                    <Card key={plan.id} className={`flex flex-col relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                        {plan.popular && (
                            <div className="absolute -top-4 left-0 right-0 flex justify-center">
                                <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                                    MOST POPULAR
                                </span>
                            </div>
                        )}
                        <CardHeader>
                            <CardTitle className="text-2xl">{plan.name}</CardTitle>
                            <CardDescription>{plan.description}</CardDescription>
                            <div className="mt-4 flex items-baseline">
                                <span className="text-4xl font-extrabold">{plan.price}</span>
                                <span className="text-muted-foreground ml-1">{plan.period}</span>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <ul className="space-y-3 pt-4">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-start">
                                        <Check className="h-5 w-5 text-green-500 mr-2 shrink-0" />
                                        <span className="text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button
                                className="w-full"
                                variant={plan.popular ? "default" : "outline"}
                                disabled={!!loading}
                                onClick={() => handleSubscribe(plan.id)}
                            >
                                {loading === plan.id && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {plan.id === "free" ? "Get Started" : "Subscribe"}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
