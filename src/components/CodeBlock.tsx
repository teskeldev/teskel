import * as React from "react";
import { cn } from "@/lib/cn";

export function CodeBlock({
  code,
  language = "bash",
  className,
  fileName,
}: {
  code: string;
  language?: string;
  className?: string;
  fileName?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-black/10 bg-ink-900 text-ink-100 shadow-soft",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-ink-300">
        <span className="font-mono">{fileName ?? language}</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider">
          {language}
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
