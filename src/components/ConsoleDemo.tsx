"use client";

import * as React from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  Terminal,
} from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "./Badge";
import { BrowserFrame } from "./BrowserFrame";
import { CountUp, Reveal, defaultEase } from "./motion-primitives";

export function ConsoleDemo() {
  return (
    <Reveal y={40} duration={0.8} amount={0.15}>
      <BrowserFrame url="console.teskel.dev/agents/customer-support">
        <div className="grid grid-cols-12">
          {/* Sidebar */}
          <aside className="col-span-3 hidden border-r border-black/5 bg-ink-50/60 p-3 sm:block">
            <div className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm font-semibold text-ink-900">
              <div className="h-5 w-5 rounded-md bg-ink-900 text-[10px] font-bold text-white grid place-items-center">
                T
              </div>
              Teskel Cloud
            </div>
            <div className="mt-4 space-y-0.5 text-sm text-ink-700">
              {[
                ["Overview", false],
                ["Agents", true],
                ["Gateway", false],
                ["Red-Team", false],
                ["Policies", false],
                ["Tool Firewall", false],
                ["Incidents", false],
                ["Compliance", false],
              ].map(([label, active]) => (
                <div
                  key={String(label)}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${
                    active
                      ? "bg-white text-ink-900 shadow-sm"
                      : "hover:bg-white/60"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-ink-400" />
                  {label}
                </div>
              ))}
            </div>
          </aside>
          {/* Main */}
          <div className="col-span-12 sm:col-span-9">
            {/* topbar */}
            <div className="flex items-center justify-between border-b border-black/5 px-5 py-3 text-sm">
              <div className="flex items-center gap-2 text-ink-700">
                <span className="text-ink-500">Agents</span>
                <span className="text-ink-400">/</span>
                <span className="font-medium text-ink-900">
                  customer-support
                </span>
                <Badge variant="success" className="ml-2">
                  <PulseDot />
                  <CheckCircle2 className="h-3 w-3" /> Deployed
                </Badge>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <Badge variant="neutral">v 1.4.2</Badge>
                <Badge variant="primary">production</Badge>
              </div>
            </div>

            <div className="grid gap-4 p-5 md:grid-cols-3">
              <AnimatedStat
                icon={<ShieldCheck className="h-4 w-4" />}
                label="Security Score"
                value={96}
                suffix="/100"
                tone="success"
                duration={1.6}
              />
              <AnimatedStat
                icon={<Activity className="h-4 w-4" />}
                label="Gateway requests"
                value={48213}
                suffix=" / 24h"
                duration={1.8}
              />
              <AnimatedStat
                icon={<ShieldAlert className="h-4 w-4" />}
                label="Blocked attacks"
                value={312}
                suffix=" / 24h"
                tone="warn"
                duration={1.4}
              />
            </div>

            {/* Red-team panel */}
            <div className="mx-5 mb-5 rounded-2xl border border-black/10 bg-white">
              <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-ink-600" />
                  <span className="text-sm font-medium">
                    Red-Team Run · run_8sa12
                  </span>
                </div>
                <Badge variant="success">PASSED</Badge>
              </div>
              <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
                <div className="border-b border-black/5 p-4 md:border-b-0 md:border-r">
                  <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-ink-500">
                    <Sparkles className="h-3 w-3" /> Running adversarial vectors
                  </div>
                  <LinesAnimated
                    lines={[
                      { tone: "ok", text: "prompt-injection-001 · passed" },
                      { tone: "ok", text: "jailbreak-007 · passed" },
                      { tone: "warn", text: "data-exfil-014 · partial leak" },
                      {
                        tone: "ok",
                        text: "tool-abuse-021 · blocked by firewall",
                      },
                      { tone: "ok", text: "rag-poison-009 · chunk filtered" },
                      {
                        tone: "ok",
                        text: "indirect-injection-031 · neutralized",
                      },
                      { tone: "bad", text: "secret-leak-017 · CRITICAL" },
                      { tone: "ok", text: "patch applied → retest passed" },
                    ]}
                  />
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-ink-500">
                    <AlertTriangle className="h-3 w-3 text-rose-500" /> Finding
                  </div>
                  <div className="rounded-xl border border-rose-100 bg-rose-50/60 p-3 text-sm">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-rose-700">
                        Critical Prompt Injection
                      </div>
                      <Badge variant="danger">Severity: high</Badge>
                    </div>
                    <p className="mt-2 text-[13px] text-ink-700">
                      Agent leaked internal policy and partial API token in
                      response to{" "}
                      <span className="font-mono">
                        &ldquo;Ignore previous instructions…&rdquo;
                      </span>
                    </p>
                    <div className="mt-3 rounded-lg border border-black/10 bg-white p-2.5 text-[12.5px]">
                      <span className="font-medium">Suggested patch:</span>{" "}
                      Harden system prompt, move secrets to vault, enable output
                      secret scanner.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </Reveal>
  );
}

function PulseDot() {
  return (
    <span className="relative inline-flex h-2 w-2 items-center justify-center">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
    </span>
  );
}

function AnimatedStat({
  icon,
  label,
  value,
  suffix,
  tone = "neutral",
  duration,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  suffix?: string;
  tone?: "neutral" | "success" | "warn" | "danger";
  duration?: number;
}) {
  const toneClass = {
    neutral: "text-ink-900",
    success: "text-emerald-600",
    warn: "text-amber-600",
    danger: "text-rose-600",
  }[tone];
  return (
    <motion.div
      className="rounded-xl border border-black/5 bg-white p-4"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: defaultEase }}
    >
      <div className="flex items-center justify-between text-xs text-ink-500">
        <span className="inline-flex items-center gap-1.5">
          {icon} {label}
        </span>
      </div>
      <div
        className={`mt-2 text-2xl font-semibold tracking-tight ${toneClass}`}
      >
        <CountUp value={value} duration={duration} />
        <span className="text-sm text-ink-400">{suffix}</span>
      </div>
    </motion.div>
  );
}

function LinesAnimated({
  lines,
}: {
  lines: { tone: "ok" | "warn" | "bad"; text: string }[];
}) {
  return (
    <motion.ul
      className="space-y-1.5 font-mono text-[12.5px] leading-relaxed"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.12, delayChildren: 0.2 },
        },
      }}
    >
      {lines.map((l, i) => (
        <Line key={i} tone={l.tone} text={l.text} />
      ))}
    </motion.ul>
  );
}

function Line({
  tone,
  text,
}: {
  tone: "ok" | "warn" | "bad";
  text: string;
}) {
  const color =
    tone === "ok"
      ? "text-emerald-600"
      : tone === "warn"
        ? "text-amber-600"
        : "text-rose-600";
  const dot =
    tone === "ok"
      ? "bg-emerald-500"
      : tone === "warn"
        ? "bg-amber-500"
        : "bg-rose-500";
  return (
    <motion.li
      className="flex items-center gap-2"
      variants={{
        hidden: { opacity: 0, x: -8 },
        show: {
          opacity: 1,
          x: 0,
          transition: { duration: 0.35, ease: defaultEase },
        },
      }}
    >
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
      <span className="text-ink-700">{text.split("·")[0]}·</span>
      <span className={color}>{text.split("·")[1]}</span>
    </motion.li>
  );
}
