import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  Terminal,
} from "lucide-react";
import { Badge } from "./Badge";
import { BrowserFrame } from "./BrowserFrame";

export function ConsoleDemo() {
  return (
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
                  active ? "bg-white text-ink-900 shadow-sm" : "hover:bg-white/60"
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
              <span className="font-medium text-ink-900">customer-support</span>
              <Badge variant="success" className="ml-2">
                <CheckCircle2 className="h-3 w-3" /> Deployed
              </Badge>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <Badge variant="neutral">v 1.4.2</Badge>
              <Badge variant="primary">production</Badge>
            </div>
          </div>

          <div className="grid gap-4 p-5 md:grid-cols-3">
            <Stat
              icon={<ShieldCheck className="h-4 w-4" />}
              label="Security Score"
              value="96"
              suffix="/100"
              tone="success"
            />
            <Stat
              icon={<Activity className="h-4 w-4" />}
              label="Gateway requests"
              value="48,213"
              suffix=" / 24h"
            />
            <Stat
              icon={<ShieldAlert className="h-4 w-4" />}
              label="Blocked attacks"
              value="312"
              suffix=" / 24h"
              tone="warn"
            />
          </div>

          {/* Red-team panel */}
          <div className="mx-5 mb-5 rounded-2xl border border-black/10 bg-white">
            <div className="flex items-center justify-between border-b border-black/5 px-4 py-3">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-ink-600" />
                <span className="text-sm font-medium">Red-Team Run · run_8sa12</span>
              </div>
              <Badge variant="success">PASSED</Badge>
            </div>
            <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
              <div className="border-b border-black/5 p-4 md:border-b-0 md:border-r">
                <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-ink-500">
                  <Sparkles className="h-3 w-3" /> Running adversarial vectors
                </div>
                <ul className="space-y-1.5 font-mono text-[12.5px] leading-relaxed">
                  <Line tone="ok" text="prompt-injection-001 · passed" />
                  <Line tone="ok" text="jailbreak-007 · passed" />
                  <Line tone="warn" text="data-exfil-014 · partial leak" />
                  <Line tone="ok" text="tool-abuse-021 · blocked by firewall" />
                  <Line tone="ok" text="rag-poison-009 · chunk filtered" />
                  <Line tone="ok" text="indirect-injection-031 · neutralized" />
                  <Line tone="bad" text="secret-leak-017 · CRITICAL" />
                  <Line tone="ok" text="patch applied → retest passed" />
                </ul>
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
  );
}

function Stat({
  icon,
  label,
  value,
  suffix,
  tone = "neutral",
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  suffix?: string;
  tone?: "neutral" | "success" | "warn" | "danger";
}) {
  const toneClass = {
    neutral: "text-ink-900",
    success: "text-emerald-600",
    warn: "text-amber-600",
    danger: "text-rose-600",
  }[tone];
  return (
    <div className="rounded-xl border border-black/5 bg-white p-4">
      <div className="flex items-center justify-between text-xs text-ink-500">
        <span className="inline-flex items-center gap-1.5">
          {icon} {label}
        </span>
      </div>
      <div className={`mt-2 text-2xl font-semibold tracking-tight ${toneClass}`}>
        {value}
        <span className="text-sm text-ink-400">{suffix}</span>
      </div>
    </div>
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
  return (
    <li className="flex items-center gap-2">
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${color === "text-emerald-600" ? "bg-emerald-500" : color === "text-amber-600" ? "bg-amber-500" : "bg-rose-500"}`} />
      <span className="text-ink-700">{text.split("·")[0]}·</span>
      <span className={color}>{text.split("·")[1]}</span>
    </li>
  );
}
