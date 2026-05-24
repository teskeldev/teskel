import Link from "next/link";
import { Container } from "@/components/Section";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { ShieldCheck, Github } from "lucide-react";

export const metadata = {
  title: "Login",
  description: "Sign in to your Teskel workspace.",
};

export default function LoginPage() {
  return (
    <section className="pink-canvas min-h-[calc(100vh-4rem)]">
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-2">
        <div className="hidden lg:block">
          <Logo />
          <h1 className="mt-8 max-w-md text-balance text-4xl font-semibold tracking-tight text-ink-900">
            Welcome back to the AI security control plane.
          </h1>
          <p className="mt-4 max-w-md text-balance text-lg text-ink-600">
            Sign in to manage agents, run red-team scans, review incidents, and
            ship safe AI to production.
          </p>
          <ul className="mt-6 space-y-2 text-[15px] text-ink-700">
            {[
              "Single sign-on across all your workspaces",
              "Audit log streamed to your SIEM",
              "Region pinned to your workspace policy",
            ].map((l) => (
              <li key={l} className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" /> {l}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-md rounded-2xl border border-black/5 bg-white p-7 shadow-soft">
          <div className="lg:hidden mb-4">
            <Logo />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-ink-900">
            Sign in to Teskel
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            Use your work email or SSO.
          </p>
          <form className="mt-6 space-y-4" action="/dashboard" method="get">
            <Field
              id="email"
              type="email"
              label="Work email"
              autoComplete="email"
              placeholder="you@company.com"
            />
            <Field
              id="password"
              type="password"
              label="Password"
              autoComplete="current-password"
              placeholder="••••••••"
            />
            <Button variant="primary" size="lg" className="w-full" type="submit">
              Continue
            </Button>
          </form>

          <div className="relative my-5 flex items-center gap-2 text-xs text-ink-400">
            <div className="h-px flex-1 bg-black/5" />
            or
            <div className="h-px flex-1 bg-black/5" />
          </div>

          <div className="grid gap-2">
            <Button variant="secondary" size="md" className="w-full">
              <ShieldCheck className="h-4 w-4" /> Continue with SSO
            </Button>
            <Button variant="secondary" size="md" className="w-full">
              <Github className="h-4 w-4" /> Continue with GitHub
            </Button>
          </div>

          <p className="mt-6 text-center text-sm text-ink-500">
            Don't have an account?{" "}
            <Link href="/signup" className="font-medium text-primary">
              Sign up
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
