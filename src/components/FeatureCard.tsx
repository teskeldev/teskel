"use client";

import * as React from "react";
import { motion } from "framer-motion";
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
    <motion.div
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-soft transition-shadow",
        className,
      )}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: "transform" }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(280px circle at 30% 0%, rgba(49,124,255,0.06), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="relative">
        <motion.div
          className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-white"
          whileHover={{ scale: 1.05, rotate: -3 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {icon}
        </motion.div>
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
    </motion.div>
  );
}
