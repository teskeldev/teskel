import { Container, Section } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { Sparkles, ShieldCheck, Bug, FilePlus, Network } from "lucide-react";

export const metadata = {
  title: "Changelog",
  description:
    "Release notes for the Teskel platform — gateway, red-team, guardrails, console, SDKs, and CLI.",
};

const entries: {
  date: string;
  version: string;
  title: string;
  tag: "Feature" | "Improvement" | "Fix" | "Security";
  bullets: string[];
}[] = [
  {
    date: "May 18, 2026",
    version: "2026.05.2",
    title: "Teskel Red-Team v2",
    tag: "Feature",
    bullets: [
      "New adversarial-agent engine across 15 attack categories.",
      "Autonomous patch suggestions with retest in one click.",
      "Security Score now includes business-logic-abuse vectors.",
      "Custom attack packs for finance and healthcare verticals.",
    ],
  },
  {
    date: "May 04, 2026",
    version: "2026.05.0",
    title: "Tool Firewall GA",
    tag: "Feature",
    bullets: [
      "Argument validation with schema-aware rules.",
      "Human-approval flows via Slack, PagerDuty, and email.",
      "Tool risk scoring and replay-able audit trail.",
    ],
  },
  {
    date: "April 22, 2026",
    version: "2026.04.3",
    title: "Gateway: semantic cache",
    tag: "Improvement",
    bullets: [
      "Semantic cache reduces average latency by 38% in production.",
      "Per-agent cache eviction policies.",
      "Regex-based PII keys excluded from cache by default.",
    ],
  },
  {
    date: "April 03, 2026",
    version: "2026.04.0",
    title: "Compliance Center general availability",
    tag: "Feature",
    bullets: [
      "Mapped to NIST AI RMF, OWASP GenAI Top 10 (2025), ISO 42001.",
      "Quarterly SOC 2 evidence pack auto-generation.",
      "PDF export with executive summary and detail appendix.",
    ],
  },
  {
    date: "March 19, 2026",
    version: "2026.03.5",
    title: "Security fix: gateway authz",
    tag: "Security",
    bullets: [
      "Patched authorization edge case where a stale API key could read recently-deleted logs.",
      "No customer data exposure confirmed via audit trail.",
      "Recommended action: rotate keys older than 90 days.",
    ],
  },
  {
    date: "March 05, 2026",
    version: "2026.03.1",
    title: "Console: dark mode and command palette",
    tag: "Improvement",
    bullets: [
      "Cmd-K command palette for jumping between agents, policies, and incidents.",
      "Dark theme aligned with operator workflows.",
      "Improved keyboard shortcuts across red-team studio.",
    ],
  },
];

const tagColor: Record<typeof entries[number]["tag"], "primary" | "success" | "warn" | "danger"> = {
  Feature: "primary",
  Improvement: "success",
  Fix: "warn",
  Security: "danger",
};

const tagIcon: Record<typeof entries[number]["tag"], React.ReactNode> = {
  Feature: <Sparkles className="h-3 w-3" />,
  Improvement: <Network className="h-3 w-3" />,
  Fix: <FilePlus className="h-3 w-3" />,
  Security: <ShieldCheck className="h-3 w-3" />,
};

export default function ChangelogPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-16">
          <Badge variant="dark">Changelog</Badge>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            What's new.
          </h1>
          <p className="mt-3 max-w-2xl text-balance text-lg text-ink-600">
            Release notes for the Teskel platform — features, improvements,
            fixes, and security updates.
          </p>
        </Container>
      </section>

      <Section>
        <div className="relative">
          <div className="absolute left-3 top-0 bottom-0 hidden w-px bg-black/10 sm:block" />
          <div className="space-y-8">
            {entries.map((e) => (
              <article
                key={e.version}
                className="relative grid gap-4 sm:grid-cols-[180px_1fr]"
              >
                <div className="text-sm text-ink-500 sm:pl-7 relative">
                  <div className="hidden sm:block absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-ink-900 ring-4 ring-white" />
                  <div className="font-medium text-ink-700">{e.date}</div>
                  <div>{e.version}</div>
                </div>
                <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-ink-900">
                      {e.title}
                    </h2>
                    <Badge variant={tagColor[e.tag]}>
                      <span className="inline-flex items-center gap-1">
                        {tagIcon[e.tag]} {e.tag}
                      </span>
                    </Badge>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-[15px] text-ink-700">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Bug className="mt-1 h-3 w-3 shrink-0 text-ink-400" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
