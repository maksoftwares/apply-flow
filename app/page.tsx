
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Briefcase, CheckCircle, Upload, Zap } from "lucide-react";

export function PublicHeader() {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between mx-auto px-4">
        <div className="flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">ApplyFlow</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/auth/sign-in">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link href="/auth/sign-up">
            <Button>Get Started</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t py-12 bg-muted/30">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; 2026 ApplyFlow. All rights reserved.</p>
        <div className="mt-4 flex justify-center gap-4 text-sm">
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
          <span>Contact</span>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-24 md:py-32 text-center container mx-auto px-4">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6">
            Your Personal <span className="text-primary">AI Job-Hunting Copilot</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Optimize your resume, track applications, and mock interviews with AI.
            Land your dream job faster than ever.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up">
              <Button size="lg" className="h-12 px-8 text-lg">Get Started Free</Button>
            </Link>
            <Link href="/app/upload">
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg">
                <Upload className="mr-2 h-4 w-4" /> Upload Resume
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="bg-muted/30 py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Supercharge Your Search</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "AI Resume Scoring", icon: CheckCircle, desc: "Get instant feedback on your resume's impact." },
                { title: "Smart Job Matching", icon: Briefcase, desc: "Find roles that fit your skills perfectly." },
                { title: "Application Tracker", icon: Zap, desc: "Kanban board to manage your pipeline." },
                { title: "AI Cover Letters", icon: Zap, desc: "Generate tailored cover letters in seconds." }
              ].map((f, i) => (
                <div key={i} className="p-6 bg-background rounded-xl shadow-sm border">
                  <f.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                  <p className="text-muted-foreground text-sm">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-24 container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Simple Pricing</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-8 border rounded-xl bg-background">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-xl font-normal text-muted-foreground">/mo</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-2"><CheckCircle className="h-5 w-5 text-green-500" /> 5 AI Resume Scans/mo</li>
                <li className="flex gap-2"><CheckCircle className="h-5 w-5 text-green-500" /> Basic Job Tracker</li>
                <li className="flex gap-2"><CheckCircle className="h-5 w-5 text-green-500" /> 10 AI Cover Letters</li>
              </ul>
              <Button className="w-full" variant="outline">Current Plan</Button>
            </div>
            <div className="p-8 border-2 border-primary rounded-xl bg-background relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold">POPULAR</div>
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-6">$19<span className="text-xl font-normal text-muted-foreground">/mo</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-2"><CheckCircle className="h-5 w-5 text-primary" /> Unlimited Scans</li>
                <li className="flex gap-2"><CheckCircle className="h-5 w-5 text-primary" /> Advanced Job Matching</li>
                <li className="flex gap-2"><CheckCircle className="h-5 w-5 text-primary" /> Unlimited Cover Letters</li>
                <li className="flex gap-2"><CheckCircle className="h-5 w-5 text-primary" /> Priority Support</li>
              </ul>
              <Button className="w-full">Upgrade to Pro</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
