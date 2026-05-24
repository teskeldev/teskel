import Link from "next/link";
import { Container, Section } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { CodeBlock } from "@/components/CodeBlock";
import { LinkButton } from "@/components/LinkButton";
import {
  BookOpen,
  Code2,
  Compass,
  Layers,
  ShieldCheck,
  Terminal,
  Webhook,
  Workflow,
} from "lucide-react";

export const metadata = {
  title: "Docs",
  description:
    "Quickstart, SDK, CLI, and API reference for the Teskel AI security platform.",
};

const sections: {
  title: string;
  icon: React.ReactNode;
  items: { label: string; href: string }[];
}[] = [
  {
    title: "Get started",
    icon: <Compass className="h-4 w-4" />,
    items: [
      { label: "Introduction", href: "/docs#intro" },
      { label: "Quickstart (5 min)", href: "/docs#quickstart" },
      { label: "Concepts: Gateway, Red-Team, Policies", href: "/docs#concepts" },
      { label: "First red-team run", href: "/docs#first-redteam" },
    ],
  },
  {
    title: "AI Gateway",
    icon: <Layers className="h-4 w-4" />,
    items: [
      { label: "Routing & fallback", href: "/docs#routing" },
      { label: "Semantic cache", href: "/docs#cache" },
      { label: "Token budgets", href: "/docs#budgets" },
      { label: "Streaming responses", href: "/docs#streaming" },
    ],
  },
  {
    title: "Security",
    icon: <ShieldCheck className="h-4 w-4" />,
    items: [
      { label: "Attack packs", href: "/docs#attack-packs" },
      { label: "Security Score", href: "/docs#score" },
      { label: "Policies & guardrails", href: "/docs#policies" },
      { label: "Tool firewall", href: "/docs#tool-firewall" },
    ],
  },
  {
    title: "SDK & CLI",
    icon: <Terminal className="h-4 w-4" />,
    items: [
      { label: "TypeScript SDK", href: "/docs#sdk-ts" },
      { label: "Python SDK", href: "/docs#sdk-py" },
      { label: "CLI reference", href: "/docs#cli" },
      { label: "GitHub Action", href: "/docs#github-action" },
    ],
  },
  {
    title: "API reference",
    icon: <Code2 className="h-4 w-4" />,
    items: [
      { label: "Agents API", href: "/docs#api-agents" },
      { label: "Gateway API", href: "/docs#api-gateway" },
      { label: "Red-Team API", href: "/docs#api-redteam" },
      { label: "Policy API", href: "/docs#api-policy" },
      { label: "Incidents API", href: "/docs#api-incidents" },
    ],
  },
  {
    title: "Operations",
    icon: <Workflow className="h-4 w-4" />,
    items: [
      { label: "Self-hosted install", href: "/docs#self-host" },
      { label: "SIEM streaming", href: "/docs#siem" },
      { label: "Audit log retention", href: "/docs#retention" },
      { label: "Webhooks", href: "/docs#webhooks" },
    ],
  },
];

export default function DocsPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-16">
          <Badge variant="dark">Docs</Badge>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            Everything you need to ship safe AI.
          </h1>
          <p className="mt-3 max-w-2xl text-balance text-lg text-ink-600">
            Guides, references, and recipes for the Teskel platform — built for
            developers, AppSec, and platform teams.
          </p>
          <div className="mt-5 flex gap-3">
            <LinkButton href="#quickstart" variant="primary" size="md">
              Quickstart
            </LinkButton>
            <LinkButton href="#cli" variant="outline" size="md">
              CLI reference
            </LinkButton>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft"
            >
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-ink-900 text-white">
                {s.icon}
              </div>
              <div className="mt-3 text-lg font-semibold text-ink-900">
                {s.title}
              </div>
              <ul className="mt-3 space-y-1.5 text-sm">
                {s.items.map((it) => (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      className="text-ink-600 hover:text-ink-900"
                    >
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="quickstart" className="bg-ink-50/60">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Badge variant="primary">Quickstart</Badge>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
              Run your first red-team in 5 minutes.
            </h2>
            <p className="mt-3 max-w-xl text-ink-600">
              The fastest path is the CLI. Authenticate, point Teskel at any AI
              endpoint, and run the standard attack pack.
            </p>
            <ol className="mt-6 space-y-3 text-[15px] text-ink-700">
              <Step n={1}>Install the CLI: <code>npm i -g @teskel/cli</code></Step>
              <Step n={2}>
                Log in with <code>teskel login</code> — opens browser SSO.
              </Step>
              <Step n={3}>
                Initialize a project with <code>teskel init my-agent</code>.
              </Step>
              <Step n={4}>
                Point Teskel at your endpoint:{" "}
                <code>teskel target set --url https://api.acme.ai/chat</code>
              </Step>
              <Step n={5}>
                Run a scan with <code>teskel test --red-team</code> and watch
                the Security Score appear.
              </Step>
            </ol>
          </div>
          <CodeBlock
            fileName="terminal"
            language="bash"
            code={`$ npm i -g @teskel/cli
$ teskel login
✓ Logged in as you@acme.id

$ teskel init my-agent
✓ Project teskel.toml created

$ teskel target set \\
    --url https://api.acme.ai/chat

$ teskel test --red-team --intensity standard
→ Running 500 vectors …
✓ Done in 41s
Teskel Security Score: 96 / 100`}
          />
        </div>
      </Section>

      <Section id="api-gateway">
        <Badge variant="primary">API</Badge>
        <h2 className="mt-3 text-2xl font-semibold text-ink-900 sm:text-3xl">
          POST /v1/gateway/chat
        </h2>
        <p className="mt-2 max-w-2xl text-ink-600">
          Send a chat completion through Teskel. The gateway authenticates,
          enforces policy, masks PII, and routes to the right provider.
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <CodeBlock
            fileName="request.http"
            language="http"
            code={`POST /v1/gateway/chat HTTP/1.1
Host: api.teskel.dev
Authorization: Bearer tsk_live_…
Content-Type: application/json

{
  "agentId": "customer-support",
  "messages": [
    { "role": "user", "content": "What is my balance?" }
  ],
  "guardrails": {
    "piiMasking": true,
    "toolFirewall": true,
    "promptInjectionDetection": true
  }
}`}
          />
          <CodeBlock
            fileName="response.json"
            language="json"
            code={`{
  "id": "msg_8sa12",
  "agentId": "customer-support",
  "provider": "gemini",
  "model": "gemini-1.5-pro",
  "output": "Your current balance is …",
  "usage": {
    "promptTokens": 124,
    "completionTokens": 1718,
    "costUsd": 0.018
  },
  "guardrails": {
    "policyHits": ["mask:pii"],
    "blocked": false,
    "riskScore": 4
  }
}`}
          />
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-2 text-sm text-ink-500">
            <Webhook className="h-4 w-4" /> Webhooks · Streaming · SIEM
          </div>
          <h3 className="mt-2 text-2xl font-semibold text-ink-900">
            Wire Teskel into your stack.
          </h3>
          <p className="mt-2 max-w-2xl text-ink-600">
            Push events to your SIEM, observability stack, or chatops in real
            time. Subscribe to{" "}
            <code className="rounded bg-ink-100 px-1.5 py-0.5 text-xs">
              gateway.request.blocked
            </code>
            ,{" "}
            <code className="rounded bg-ink-100 px-1.5 py-0.5 text-xs">
              redteam.finding.critical
            </code>
            , and{" "}
            <code className="rounded bg-ink-100 px-1.5 py-0.5 text-xs">
              incident.escalated
            </code>{" "}
            via signed webhooks.
          </p>
        </div>
      </Section>

      <Section>
        <div className="rounded-2xl border border-black/5 bg-ink-900 p-8 text-white shadow-soft">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <BookOpen className="h-4 w-4" /> Need more depth?
          </div>
          <h3 className="mt-2 text-2xl font-semibold">
            Explore advanced topics.
          </h3>
          <p className="mt-2 max-w-2xl text-white/70">
            Multi-region routing, BYO model providers, policy-as-code testing,
            and air-gapped deployment.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="/contact" variant="primary" size="md">
              Talk to a solutions engineer
            </LinkButton>
            <LinkButton href="/changelog" variant="secondary" size="md">
              See changelog
            </LinkButton>
          </div>
        </div>
      </Section>
    </>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-900 text-xs font-semibold text-white">
        {n}
      </span>
      <span>{children}</span>
    </li>
  );
}
