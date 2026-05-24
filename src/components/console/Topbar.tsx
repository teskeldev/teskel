"use client";

import { usePathname } from "next/navigation";
import { Search, Bell, ChevronRight, Slash } from "lucide-react";
import { cn } from "@/lib/cn";

export function Topbar() {
  const pathname = usePathname();
  
  // Simple breadcrumb generation
  const segments = pathname?.split("/").filter(Boolean) || [];
  const isHome = segments.length === 1 && segments[0] === "console";
  
  return (
    <header className="flex h-14 items-center justify-between border-b border-black/5 bg-white/70 backdrop-blur-md px-6 z-10 sticky top-0">
      <div className="flex items-center gap-2">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-1 text-sm font-medium text-ink-500">
          <span className={cn("transition-colors cursor-pointer hover:text-ink-900", isHome && "text-ink-900")}>
            Acme Corp
          </span>
          {!isHome && (
            <>
              <Slash className="h-4 w-4 text-ink-400 -rotate-12" />
              <span className="text-ink-900 capitalize">
                {segments[1]?.replace("-", " ")}
              </span>
              {segments[2] && (
                <>
                  <Slash className="h-4 w-4 text-ink-400 -rotate-12" />
                  <span className="text-ink-900 font-mono text-xs">
                    {segments[2]}
                  </span>
                </>
              )}
            </>
          )}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {/* Environment Switcher */}
        <div className="hidden sm:flex items-center gap-1 rounded-full bg-ink-100/50 p-1">
          {["Production", "Staging", "Dev"].map((env) => (
            <button
              key={env}
              className={cn(
                "px-3 py-1 text-xs font-medium rounded-full transition-colors",
                env === "Production" 
                  ? "bg-ink-900 text-white shadow-sm" 
                  : "text-ink-500 hover:text-ink-900 hover:bg-black/5"
              )}
            >
              {env}
            </button>
          ))}
        </div>

        {/* Global Search */}
        <button className="flex items-center gap-2 rounded-xl bg-ink-100/50 px-3 py-2 text-sm text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900 w-64 group">
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Search...</span>
          <kbd className="hidden rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-ink-500 shadow-sm sm:inline-block transition-colors group-hover:text-ink-900">
            ⌘K
          </kbd>
        </button>

        {/* Notifications */}
        <button className="relative rounded-full p-1.5 text-ink-500 hover:bg-black/5 hover:text-ink-900 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>
      </div>
    </header>
  );
}
