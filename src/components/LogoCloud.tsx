"use client";

import { cn } from "@/lib/cn";
import { Marquee } from "./motion-primitives";

const customers = [
  "Atlassian",
  "Stripe",
  "Vercel",
  "Cloudflare",
  "Shopify",
  "Datadog",
  "Notion",
  "MongoDB",
];

export function LogoCloud({ className }: { className?: string }) {
  return (
    <div className={cn("", className)}>
      <div className="text-center text-sm font-medium text-ink-500">
        Trusted by security and platform teams at fast-moving companies
      </div>
      <Marquee className="mt-8" speed={36}>
        {customers.map((name) => (
          <FauxLogo key={name} name={name} />
        ))}
      </Marquee>
    </div>
  );
}

function FauxLogo({ name }: { name: string }) {
  const initial = name[0];
  return (
    <div className="inline-flex shrink-0 items-center gap-2 text-ink-500/80 grayscale transition hover:opacity-100">
      <span className="grid h-6 w-6 place-items-center rounded-md bg-ink-200 text-[11px] font-bold text-ink-700">
        {initial}
      </span>
      <span className="text-[15px] text-ink-600">{name}</span>
    </div>
  );
}
