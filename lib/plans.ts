export interface Plan {
    id: string
    name: string
    price: string
    period: string
    features: string[]
    description: string
    popular?: boolean
}

export const PLANS: Plan[] = [
    {
        id: "free",
        name: "Hobby",
        price: "$0",
        period: "/month",
        description: "Perfect for casual job seekers",
        features: [
            "50 AI generations per month",
            "20 daily job views",
            "Basic resume analysis",
            "Manual application tracking"
        ]
    },
    {
        id: "premium",
        name: "Pro",
        price: "$19",
        period: "/month",
        description: "For serious career movers",
        popular: true,
        features: [
            "Unlimited AI generations",
            "Unlimited job views",
            "Advanced resume scoring",
            "AI Cover Letter Generator",
            "Priority support"
        ]
    },
    {
        id: "team",
        name: "Team",
        price: "$49",
        period: "/month",
        description: "Collaborate with a career coach",
        features: [
            "Everything in Pro",
            "3 team members",
            "Shared application tracker",
            "Mock interview sessions",
            "API access"
        ]
    }
]
