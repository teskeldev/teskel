import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function AnnouncementPill({
  href,
  label,
  tag,
  className,
}: {
  href: string;
  label: string;
  tag?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full bg-ink-900 px-3 py-1.5 text-sm text-white shadow-soft hover:bg-ink-800",
        className,
      )}
    >
      {tag ? (
        <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
          {tag}
        </span>
      ) : null}
      <span className="font-medium">{label}</span>
      <ArrowUpRight className="h-3.5 w-3.5 -translate-y-px opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-1" />
    </Link>
  );
}
