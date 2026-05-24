import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "neutral" | "primary" | "success" | "warn" | "danger" | "dark";

export function Badge({
  children,
  variant = "neutral",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const variants: Record<Variant, string> = {
    neutral: "bg-ink-100 text-ink-700",
    primary: "bg-primary-soft text-primary",
    success: "bg-emerald-50 text-emerald-700",
    warn: "bg-amber-50 text-amber-700",
    danger: "bg-rose-50 text-rose-700",
    dark: "bg-ink-900 text-white",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
