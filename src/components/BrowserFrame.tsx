import * as React from "react";
import { cn } from "@/lib/cn";

export function BrowserFrame({
  children,
  className,
  url = "console.teskel.dev",
  title,
}: {
  children: React.ReactNode;
  className?: string;
  url?: string;
  title?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-black/10 bg-white shadow-ring",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-black/5 bg-ink-50 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </div>
        <div className="ml-3 flex h-7 flex-1 items-center justify-center rounded-md border border-black/5 bg-white px-3 text-xs text-ink-500">
          <span className="truncate">{url}</span>
        </div>
        {title ? (
          <div className="hidden text-xs text-ink-500 md:block">{title}</div>
        ) : null}
      </div>
      <div className="bg-white">{children}</div>
    </div>
  );
}
