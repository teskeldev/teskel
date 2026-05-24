import Link from "next/link";
import { Container } from "@/components/Section";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { CheckCircle2, ShieldCheck, Github } from "lucide-react";

export const metadata = {
  title: "Sign up",
  description: "Create a free Teskel workspace.",
};

export default function SignupPage() {
  return (
    <section className="pink-canvas min-h-[calc(100vh-4rem)]">
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2">
        <div className="hidden lg:block">
          <Logo />
          <h1 className="mt-8 max-w-md text-balance text-4xl font-semibold tracking-tight text-ink-900">
            Start securing your AI agents in 60 seconds.
          </h1>
          <p className="mt-4 max-w-md text-balance text-lg text-ink-600">
            Free tier includes 3 agents, 1,000 gateway requests/month, and 100
            red-team vectors/month.
          </p>
          <ul className="mt-6 space-y-2 text-[15px] text-ink-700">
            {[
              "No credit card required",
              "SSO available on every plan",
              "SOC 2-aligned by default",
              "Cancel anytime — your data is yours",
            ].map((l) => (
              <li key={l} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {l}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-md rounded-2xl border border-black/5 bg-white p-7 shadow-soft">
          <div className="lg:hidden mb-4">
            <Logo />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink-900">
            Create your workspace
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            Free, forever — upgrade anytime.
          </p>
          <form className="mt-6 space-y-4" action="/dashboard" method="get">
            <div className="grid grid-cols-2 gap-3">
              <Field id="firstName" label="First name" autoComplete="given-name" />
              <Field id="lastName" label="Last name" autoComplete="family-name" />
            </div>
            <Field
              id="email"
              type="email"
              label="Work email"
              autoComplete="email"
              placeholder="you@company.com"
            />
            <Field
              id="workspace"
              label="Workspace name"
              placeholder="acme-ai"
            />
            <Field
              id="password"
              type="password"
              label="Password"
              autoComplete="new-password"
              placeholder="At least 12 characters"
            />
            <Button variant="primary" size="lg" className="w-full" type="submit">
              Create workspace
            </Button>
          </form>

          <div className="relative my-5 flex items-center gap-2 text-xs text-ink-400">
            <div className="h-px flex-1 bg-black/5" />
            or
            <div className="h-px flex-1 bg-black/5" />
          </div>

          <div className="grid gap-2">
            <Button variant="secondary" size="md" className="w-full">
              <ShieldCheck className="h-4 w-4" /> Sign up with SSO
            </Button>
            <Button variant="secondary" size="md" className="w-full">
              <Github className="h-4 w-4" /> Sign up with GitHub
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-ink-500">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary">
              Sign in
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink-700">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-[15px] outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
