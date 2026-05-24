import { cn } from "@/lib/cn";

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
      <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
        {customers.map((name) => (
          <div
            key={name}
            className="flex items-center justify-center text-center text-base font-semibold tracking-tight text-ink-500/80 grayscale opacity-80 transition hover:opacity-100"
          >
            <FauxLogo name={name} />
          </div>
        ))}
      </div>
    </div>
  );
}

function FauxLogo({ name }: { name: string }) {
  // tiny consistent mark per name (no external logos)
  const initial = name[0];
  return (
    <div className="inline-flex items-center gap-2">
      <span className="grid h-6 w-6 place-items-center rounded-md bg-ink-200 text-[11px] font-bold text-ink-700">
        {initial}
      </span>
      <span className="text-[15px] text-ink-600">{name}</span>
    </div>
  );
}
