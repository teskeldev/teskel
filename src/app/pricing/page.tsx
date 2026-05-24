import { Check, X, Sparkles } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/Section";
import { LinkButton } from "@/components/LinkButton";
import { Badge } from "@/components/Badge";
import { cn } from "@/lib/cn";

export const metadata = {
  title: "Pricing",
  description:
    "Free, Pro, Team, and Enterprise plans for Teskel — AI Gateway, Red-Team, Guardrails, Tool Firewall, and Compliance.",
};

type Plan = {
  name: string;
  tagline: string;
  price: string;
  period?: string;
  highlight?: boolean;
  cta: { label: string; href: string };
  features: string[];
};

const plans: Plan[] = [
  {
    name: "Free",
    tagline: "For curious developers and small projects",
    price: "$0",
    period: "/month",
    cta: { label: "Start free", href: "/signup" },
    features: [
      "3 agents",
      "1 workspace",
      "1,000 gateway requests / month",
      "100 red-team vectors / month",
      "Basic logs (7 days)",
      "Community support",
    ],
  },
  {
    name: "Pro",
    tagline: "For builders shipping AI to real users",
    price: "$99",
    period: "/month",
    cta: { label: "Start free trial", href: "/signup?plan=pro" },
    features: [
      "10 agents",
      "50,000 gateway requests / month",
      "5,000 red-team vectors / month",
      "Basic policy builder",
      "PII masking",
      "30-day log retention",
      "Email support",
    ],
  },
  {
    name: "Team",
    tagline: "For teams scaling AI across products",
    price: "$999",
    period: "/month",
    highlight: true,
    cta: { label: "Start free trial", href: "/signup?plan=team" },
    features: [
      "50 agents",
      "500,000 gateway requests / month",
      "Advanced red-team",
      "Tool firewall",
      "RAG Shield",
      "Slack & PagerDuty alerts",
      "Team RBAC",
      "GitHub Action + SDKs",
      "90-day log retention",
    ],
  },
  {
    name: "Enterprise",
    tagline: "For regulated and global organizations",
    price: "Custom",
    cta: { label: "Talk to sales", href: "/contact" },
    features: [
      "Unlimited agents",
      "SSO / SAML / SCIM",
      "Dedicated tenant",
      "Private cloud / on-prem",
      "Custom policy packs",
      "SIEM integration",
      "Compliance reports (SOC 2, ISO, NIST)",
      "99.9% uptime SLA",
      "Dedicated solutions engineer",
    ],
  },
];

const usage: { label: string; price: string }[] = [
  { label: "Additional gateway request", price: "$0.0002 / request" },
  { label: "Additional red-team vector", price: "$0.05 / vector" },
  { label: "Log retention extension", price: "$50 / 30 days" },
  { label: "Sandbox runtime minutes", price: "$0.02 / minute" },
  { label: "Compliance report (PDF)", price: "$150 / report" },
  { label: "Dedicated region", price: "$2,500 / month" },
];

const matrix: {
  section: string;
  rows: { feature: string; values: (string | boolean)[] }[];
}[] = [
  {
    section: "AI Gateway",
    rows: [
      { feature: "Multi-provider routing", values: [true, true, true, true] },
      { feature: "Semantic cache", values: [false, true, true, true] },
      { feature: "Token budgets per agent", values: [false, true, true, true] },
      {
        feature: "Region-aware routing",
        values: [false, false, true, true],
      },
      { feature: "Private model routing", values: [false, false, true, true] },
    ],
  },
  {
    section: "Security",
    rows: [
      { feature: "Prompt injection detector", values: [true, true, true, true] },
      { feature: "PII / DLP masking", values: [false, true, true, true] },
      { feature: "Tool Firewall", values: [false, false, true, true] },
      { feature: "RAG Shield", values: [false, false, true, true] },
      { feature: "Sandbox runtime", values: [false, false, false, true] },
    ],
  },
  {
    section: "Red-Team",
    rows: [
      { feature: "Quick scan (50)", values: [true, true, true, true] },
      { feature: "Standard scan (500)", values: [false, true, true, true] },
      { feature: "Deep scan (5,000)", values: [false, false, true, true] },
      { feature: "Enterprise scan (50k+)", values: [false, false, false, true] },
      {
        feature: "Custom attack packs by industry",
        values: [false, false, false, true],
      },
    ],
  },
  {
    section: "Governance & Compliance",
    rows: [
      { feature: "Audit logs", values: ["7 days", "30 days", "90 days", "Custom"] },
      { feature: "SSO / SAML", values: [false, false, "Optional", true] },
      { feature: "SCIM", values: [false, false, false, true] },
      {
        feature: "Compliance reports",
        values: [false, false, "Basic", "SOC2 + ISO + NIST"],
      },
      { feature: "Dedicated tenant", values: [false, false, false, true] },
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-16 sm:py-20 text-center">
          <Badge variant="dark">Pricing</Badge>
          <h1 className="mt-4 mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            Simple plans. Honest usage pricing.
          </h1>
          <p className="mt-4 mx-auto max-w-2xl text-balance text-lg text-ink-600">
            Start free with 1,000 gateway requests and 100 red-team vectors per
            month. Pay only for what you use as you scale.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-4 lg:grid-cols-4">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>

        <div className="mt-14">
          <SectionHeading
            eyebrow="Usage-based add-ons"
            title="Pay only for the AI traffic you protect."
            description="All plans include a generous baseline. Add capacity or premium features without renegotiating your contract."
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {usage.map((u) => (
              <div
                key={u.label}
                className="flex items-center justify-between rounded-xl border border-black/5 bg-white p-4 shadow-soft"
              >
                <div className="text-sm text-ink-700">{u.label}</div>
                <div className="text-sm font-semibold text-ink-900">
                  {u.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <SectionHeading
          eyebrow="Plan comparison"
          title="What's included in each plan."
        />
        <div className="mt-8 overflow-x-auto rounded-2xl border border-black/5 bg-white shadow-soft">
          <table className="min-w-[800px] w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/5 bg-ink-50/60 text-ink-600">
                <th className="px-4 py-3 font-medium">Feature</th>
                {plans.map((p) => (
                  <th key={p.name} className="px-4 py-3 font-medium">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.map((section) => (
                <SectionRows key={section.section} {...section} />
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeading
          align="center"
          eyebrow="FAQ"
          title="Common questions about pricing."
        />
        <div className="mt-8 mx-auto grid max-w-3xl gap-3">
          {[
            {
              q: "Do you charge per seat?",
              a: "No. Pricing is based on agents, gateway requests, and red-team usage. Add as many users to your workspace as you need.",
            },
            {
              q: "Can I bring my own model API keys?",
              a: "Yes. Teskel proxies to OpenAI, Anthropic, Gemini, Bedrock, Azure, Groq, Ollama, and any OpenAI-compatible endpoint with your keys.",
            },
            {
              q: "Is there a free trial of Enterprise features?",
              a: "Yes. We offer a 30-day pilot with SSO, dedicated tenancy, and a custom policy pack at no cost.",
            },
            {
              q: "How do you handle our data?",
              a: "Your prompts and responses are never used to train models. Logs are encrypted, scoped to your tenant, and retained per your policy.",
            },
          ].map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-black/5 bg-white p-5 shadow-soft"
            >
              <summary className="flex cursor-pointer items-center justify-between text-base font-medium">
                {f.q}
                <Sparkles className="h-4 w-4 text-primary opacity-0 transition group-open:opacity-100" />
              </summary>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-soft",
        plan.highlight && "ring-2 ring-primary/50 border-primary/30",
      )}
    >
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold text-ink-900">{plan.name}</div>
        {plan.highlight ? <Badge variant="primary">Most popular</Badge> : null}
      </div>
      <p className="mt-1 text-sm text-ink-500">{plan.tagline}</p>
      <div className="mt-5 flex items-baseline gap-1">
        <div className="text-4xl font-semibold tracking-tight text-ink-900">
          {plan.price}
        </div>
        {plan.period ? (
          <div className="text-sm text-ink-500">{plan.period}</div>
        ) : null}
      </div>
      <ul className="mt-5 flex-1 space-y-2 text-sm text-ink-700">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {f}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <LinkButton
          href={plan.cta.href}
          variant={plan.highlight ? "primary" : "dark"}
          size="md"
          className="w-full"
        >
          {plan.cta.label}
        </LinkButton>
      </div>
    </div>
  );
}

function SectionRows({
  section,
  rows,
}: {
  section: string;
  rows: { feature: string; values: (string | boolean)[] }[];
}) {
  return (
    <>
      <tr className="bg-ink-50/40">
        <td colSpan={5} className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink-600">
          {section}
        </td>
      </tr>
      {rows.map((r) => (
        <tr key={r.feature} className="border-t border-black/5">
          <td className="px-4 py-3 text-ink-800">{r.feature}</td>
          {r.values.map((v, i) => (
            <td key={i} className="px-4 py-3">
              {typeof v === "boolean" ? (
                v ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <X className="h-4 w-4 text-ink-300" />
                )
              ) : (
                <span className="text-ink-700">{v}</span>
              )}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
