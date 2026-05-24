import * as React from "react";
import { cn } from "@/lib/cn";

export function FeatureCard({
  icon,
  title,
  description,
  badge,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-soft transition-shadow hover:shadow-ring",
        className,
      )}
    >
      <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-white">
        {icon}
      </div>
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-semibold text-ink-900">{title}</h3>
        {badge ? (
          <span className="inline-flex items-center rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-medium text-primary">
            {badge}
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-600">
        {description}
      </p>
    </div>
  );
}
