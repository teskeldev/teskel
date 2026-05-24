"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { LinkButton } from "./LinkButton";
import { cn } from "@/lib/cn";

const resourceItems: { label: string; href: string }[] = [
  { label: "Blog", href: "/blog" },
  { label: "Docs", href: "/docs" },
  { label: "Careers", href: "/careers" },
  { label: "About us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Community", href: "/community" },
  { label: "Teskel for Security", href: "/security" },
  { label: "Changelog", href: "/changelog" },
  { label: "Compliance", href: "/compliance" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  if (pathname.startsWith("/console")) return null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all",
        scrolled
          ? "backdrop-blur-md bg-white/70 border-b border-black/5"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-10">
          <Logo />
          <div className="hidden items-center gap-1 md:flex">
            <NavLink href="/enterprise">Enterprise</NavLink>
            <NavLink href="/pricing">Pricing</NavLink>
            <NavLink href="/customers">Customers</NavLink>
            <div
              className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-2 text-[15px] font-medium text-ink-700 hover:text-ink-900 hover:bg-black/5",
                )}
                onClick={() => setResourcesOpen((v) => !v)}
                aria-expanded={resourcesOpen}
                aria-haspopup
              >
                Resources
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    resourcesOpen && "rotate-180",
                  )}
                />
              </button>
              {resourcesOpen && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="min-w-[240px] rounded-2xl border border-black/5 bg-white p-2 shadow-ring">
                    {resourceItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-[15px] text-ink-800 hover:bg-ink-50"
                      >
                        {item.label}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <LinkButton href="/login" variant="ghost" size="md">
            Login
          </LinkButton>
          <LinkButton href="/contact" variant="secondary" size="md">
            Contact sales
          </LinkButton>
          <LinkButton href="/signup" variant="primary" size="md">
            Sign up
          </LinkButton>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-black/5 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3">
            <MobileLink href="/enterprise">Enterprise</MobileLink>
            <MobileLink href="/pricing">Pricing</MobileLink>
            <MobileLink href="/customers">Customers</MobileLink>
            <div className="mt-2 px-3 text-xs font-medium uppercase tracking-wider text-ink-500">
              Resources
            </div>
            {resourceItems.map((item) => (
              <MobileLink key={item.href} href={item.href}>
                {item.label}
              </MobileLink>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <LinkButton href="/login" variant="secondary" size="md">
                Login
              </LinkButton>
              <LinkButton href="/signup" variant="primary" size="md">
                Sign up
              </LinkButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="rounded-full px-3 py-2 text-[15px] font-medium text-ink-700 hover:text-ink-900 hover:bg-black/5"
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="rounded-xl px-3 py-2 text-[15px] text-ink-800 hover:bg-ink-50"
    >
      {children}
    </Link>
  );
}
