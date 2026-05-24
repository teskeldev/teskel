import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2 font-semibold text-ink-900",
        className,
      )}
      aria-label="Teskel home"
    >
      <LogoMark className="h-6 w-6" />
      <span className="text-[17px] tracking-tight">Teskel</span>
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="tk-g" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#0b0b0c" />
          <stop offset="100%" stopColor="#3a3a40" />
        </linearGradient>
      </defs>
      <path
        d="M16 2.5c2.6 4.2 6.7 6.9 11.5 7.4-3.4 3.4-5.3 7.9-5.3 12.6 0 1.7.2 3.4.7 5C19 24.5 14.6 21.4 9.4 20.2 4.2 19 .9 16 .9 12.7c0-3 2.5-5.7 6-7C10.2 4.4 13.4 3.6 16 2.5Z"
        fill="url(#tk-g)"
        opacity=".18"
      />
      <path
        d="M16 4c2.2 3.3 5.6 5.4 9.5 5.7-2.7 2.9-4.2 6.6-4.2 10.5 0 1.3.2 2.7.5 4-2.4-2.3-5.8-3.9-9.7-4.6C8 18.8 5.5 16.4 5.5 13.7c0-2.5 2-4.6 4.9-5.7C12.9 7 14.6 5.6 16 4Z"
        fill="url(#tk-g)"
      />
      <circle cx="16" cy="16" r="2.2" fill="#fff" />
    </svg>
  );
}
