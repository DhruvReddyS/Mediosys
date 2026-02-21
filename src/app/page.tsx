import Link from "next/link";
import {
  Heart,
  MessageCircle,
  FileText,
  Pill,
  Brain,
  Shield,
  Mic,
  FlaskConical,
  ScanLine,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "AI Medical Consultant",
    description: "Voice and text-based AI consultations with symptom analysis and emergency detection.",
  },
  {
    icon: FileText,
    title: "Lab Report Interpreter",
    description: "Upload lab reports and get instant AI-powered interpretations with color-coded results.",
  },
  {
    icon: Mic,
    title: "MediScribe Assistant",
    description: "Real-time transcription and SOAP note generation for doctor consultations.",
  },
  {
    icon: Pill,
    title: "Medication Management",
    description: "Track medications, get reminders, and check drug interactions automatically.",
  },
  {
    icon: Brain,
    title: "Mental Health Companion",
    description: "Mood tracking, CBT exercises, guided breathing, and crisis detection.",
  },
  {
    icon: FlaskConical,
    title: "Clinical Trial Matcher",
    description: "Find relevant clinical trials matched to your health profile with AI eligibility scoring.",
  },
  {
    icon: ScanLine,
    title: "Medical Image Analysis",
    description: "AI-powered analysis of X-rays, skin lesions, and medical images.",
  },
  {
    icon: Stethoscope,
    title: "Doctor Portal",
    description: "Complete teleconsultation platform with video calls and patient management.",
  },
  {
    icon: Shield,
    title: "Security Vault",
    description: "Encrypted document storage with HIPAA-compliant access controls and audit trails.",
  },
];

const stats = [
  { value: "15+", label: "Medical Modules" },
  { value: "24/7", label: "AI Availability" },
  { value: "6", label: "Languages" },
  { value: "AES-256", label: "Encryption" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Heart className="h-7 w-7 text-medical-blue-600" />
            <span className="text-xl font-bold">
              Medio<span className="text-medical-blue-600">Sys</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Security</a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-medical-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-medical-blue-700 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-medical-blue-50/50 via-transparent to-medical-green-50/50 dark:from-medical-blue-900/20 dark:to-medical-green-600/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-medical-blue-200 bg-medical-blue-50 px-4 py-1.5 text-sm text-medical-blue-700 dark:border-medical-blue-800 dark:bg-medical-blue-900/30 dark:text-medical-blue-300">
              <Shield className="h-4 w-4" />
              HIPAA Compliant & AI-Powered
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Your Complete{" "}
              <span className="text-medical-blue-600">Medical AI</span>{" "}
              Platform
            </h1>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto">
              AI-powered consultations, lab report interpretation, medication management,
              mental health support, and more — all in one unified, accessible platform.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-medical-blue-600 px-6 py-3 text-base font-semibold text-white hover:bg-medical-blue-700 transition-colors shadow-lg shadow-medical-blue-600/25"
              >
                Start Free <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-base font-semibold hover:bg-accent transition-colors"
              >
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-medical-blue-600">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Everything You Need for{" "}
            <span className="text-medical-blue-600">Better Health</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            15 integrated modules covering every aspect of medical care — from AI consultations to emergency services.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-medical-blue-300 hover:shadow-lg hover:shadow-medical-blue-600/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-medical-blue-50 dark:bg-medical-blue-900/30">
                  <Icon className="h-6 w-6 text-medical-blue-600" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Built with{" "}
                <span className="text-medical-green-600">Security First</span>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Your health data deserves the highest level of protection. MedioSys is designed from the ground up with medical-grade security.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "AES-256 encryption at rest, TLS 1.3 in transit",
                  "HIPAA & GDPR compliant architecture",
                  "Role-based access control with audit trails",
                  "Two-factor authentication (TOTP + SMS)",
                  "AI safety guardrails with confidence scoring",
                  "Encrypted document vault with per-file keys",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-medical-green-600 mt-0.5 shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative h-64 w-64 rounded-full bg-gradient-to-br from-medical-blue-100 to-medical-green-100 dark:from-medical-blue-900/30 dark:to-medical-green-600/20 flex items-center justify-center">
                <Shield className="h-24 w-24 text-medical-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Ready to Transform Your Healthcare?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Join MedioSys today and experience the future of AI-powered medical care.
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-medical-blue-600 px-8 py-4 text-lg font-semibold text-white hover:bg-medical-blue-700 transition-colors shadow-lg shadow-medical-blue-600/25"
          >
            Get Started Free <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-medical-blue-600" />
              <span className="font-semibold">MedioSys</span>
            </div>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} MedioSys. AI-assisted platform — not a substitute for professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
