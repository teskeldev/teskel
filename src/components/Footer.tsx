"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { Github, Twitter, Linkedin } from "lucide-react";

const cols: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "AI Gateway", href: "/#gateway" },
      { label: "Automated Red-Team", href: "/#redteam" },
      { label: "Guardrail Studio", href: "/#guardrails" },
      { label: "Tool Firewall", href: "/#tool-firewall" },
      { label: "RAG Shield", href: "/#rag-shield" },
      { label: "Sandbox Runtime", href: "/#sandbox" },
      { label: "Observability", href: "/#observability" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Enterprise", href: "/enterprise" },
      { label: "Security", href: "/security" },
      { label: "Compliance", href: "/compliance" },
      { label: "Pricing", href: "/pricing" },
      { label: "Customers", href: "/customers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "Blog", href: "/blog" },
      { label: "Changelog", href: "/changelog" },
      { label: "Community", href: "/community" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Login", href: "/login" },
      { label: "Sign up", href: "/signup" },
    ],
  },
];

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/console")) return null;

  return (
    <footer className="border-t border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm text-ink-600">
              Teskel secures every AI agent before, during, and after
              deployment. Build AI fast. Govern it safely. Deploy with
              confidence.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://github.com/teskeldev/teskel"
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full p-2 text-ink-600 hover:bg-ink-100 hover:text-ink-900"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com/teskeldev"
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full p-2 text-ink-600 hover:bg-ink-100 hover:text-ink-900"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/company/teskel"
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full p-2 text-ink-600 hover:bg-ink-100 hover:text-ink-900"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-semibold text-ink-900">
                {col.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-ink-600 hover:text-ink-900"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-black/5 pt-6 text-xs text-ink-500 sm:flex-row">
          <div>© {new Date().getFullYear()} Teskel, Inc. All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-ink-900">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink-900">
              Terms
            </Link>
            <Link href="/security" className="hover:text-ink-900">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
