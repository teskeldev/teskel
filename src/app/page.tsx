import {
  Boxes,
  CircuitBoard,
  Database,
  FileBadge,
  FileLock,
  Gauge,
  Globe2,
  Layers,
  Lock,
  Network,
  Radar,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { AnnouncementPill } from "@/components/AnnouncementPill";
import { Badge } from "@/components/Badge";
import { BrowserFrame } from "@/components/BrowserFrame";
import { CodeBlock } from "@/components/CodeBlock";
import { ConsoleDemo } from "@/components/ConsoleDemo";
import { Container, Section, SectionHeading } from "@/components/Section";
import { FeatureCard } from "@/components/FeatureCard";
import { LinkButton } from "@/components/LinkButton";
import { LogoCloud } from "@/components/LogoCloud";
import {
  CountUp,
  HeroEntrance,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/motion-primitives";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogosSection />
      <PlatformSection />
      <RedTeamShowcase />
      <GatewaySection />
      <PoliciesSection />
      <SdkSection />
      <MetricsSection />
      <ComplianceSection />
      <CtaSection />
    </>
  );
}

/* ----------- HERO ----------- */

function HeroSection() {
  return (
    <section className="relative overflow-hidden brand-canvas">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-[0.35] mask-fade-bottom" />
      <Container className="relative pt-16 pb-10 sm:pt-24 sm:pb-16">
        <div className="flex flex-col items-center text-center">
          <HeroEntrance delay={0.05}>
            <AnnouncementPill
              href="/changelog"
              tag="NEW"
              label="Introducing Teskel Red-Team v2"
            />
          </HeroEntrance>
          <HeroEntrance delay={0.15} duration={0.8} y={24}>
            <h1 className="mt-7 max-w-5xl text-balance text-5xl font-semibold tracking-tight text-ink-900 sm:text-6xl md:text-7xl lg:text-[88px] lg:leading-[1.02]">
              Secure every AI agent
              <br className="hidden sm:block" /> before production.
            </h1>
          </HeroEntrance>
          <HeroEntrance delay={0.3} duration={0.7}>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-ink-600 sm:text-xl">
              Teskel is the AI security control plane for enterprise teams.
              Automated red-teaming, policy guardrails, data masking, sandboxed
              runtime, and observability for modern LLM applications.
            </p>
          </HeroEntrance>
          <HeroEntrance delay={0.45} duration={0.6}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <LinkButton href="/signup" variant="primary" size="lg">
                Start red-teaming
              </LinkButton>
              <LinkButton href="/contact" variant="secondary" size="lg">
                Book enterprise demo
              </LinkButton>
            </div>
          </HeroEntrance>
          <HeroEntrance delay={0.6} duration={0.6}>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-ink-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-500" /> OWASP GenAI
                Top 10 coverage
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileBadge className="h-4 w-4 text-emerald-500" /> NIST AI RMF
                aligned
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-emerald-500" /> SOC 2 ready
              </span>
            </div>
          </HeroEntrance>
        </div>
      </Container>

      <Container className="relative pb-24">
        <ConsoleDemo />
      </Container>
    </section>
  );
}

/* ----------- LOGOS ----------- */

function LogosSection() {
  return (
    <section className="border-t border-black/5 bg-white">
      <Container className="py-12">
        <Reveal y={16} duration={0.6}>
          <LogoCloud />
        </Reveal>
      </Container>
    </section>
  );
}

/* ----------- PLATFORM (Core Modules) ----------- */

function PlatformSection() {
  const features = [
    {
      icon: <Network className="h-4 w-4" />,
      title: "AI Gateway",
      badge: "Core",
      description:
        "One secure gateway for all model traffic. Auth, rate limits, PII detection, semantic cache, prompt-injection scan, fallback routing across OpenAI, Gemini, Anthropic, Bedrock and more.",
    },
    {
      icon: <Radar className="h-4 w-4" />,
      title: "Automated Red-Team",
      badge: "Wedge",
      description:
        "Attack your agents before attackers do. 15 attack packs covering prompt injection, jailbreak, tool abuse, RAG poisoning, secret leak, and more — with a clear 0-100 Security Score.",
    },
    {
      icon: <ShieldCheck className="h-4 w-4" />,
      title: "Guardrail Studio",
      description:
        "Turn company AI policy into enforceable runtime rules. Natural-language, visual, or policy-as-code — simulate before you ship.",
    },
    {
      icon: <FileLock className="h-4 w-4" />,
      title: "Data Shield / DLP",
      description:
        "Mask PII, KTP/NPWP, payment data, secrets, JWTs, medical records, and API keys before they ever reach an external model.",
    },
    {
      icon: <Wrench className="h-4 w-4" />,
      title: "Tool Firewall",
      description:
        "Allowlist, deny, validate arguments, simulate, and require human approval for dangerous tool calls like refunds, deletes, and money transfers.",
    },
    {
      icon: <Layers className="h-4 w-4" />,
      title: "RAG Shield",
      description:
        "Detect indirect prompt injection inside documents, enforce source trust scores, and block poisoned chunks before they enter context.",
    },
    {
      icon: <Boxes className="h-4 w-4" />,
      title: "Sandbox Runtime",
      description:
        "Run agents in isolated runtimes — Docker, gVisor, or Kata microVMs — with secret vault injection, egress allowlist, and kill switch.",
    },
    {
      icon: <Gauge className="h-4 w-4" />,
      title: "AI Observability",
      description:
        "Datadog-grade telemetry for AI: latency, cost, token usage, hallucination score, drift, and safety incidents — built on OpenTelemetry.",
    },
    {
      icon: <FileBadge className="h-4 w-4" />,
      title: "Compliance Center",
      description:
        "Export audit-ready reports mapped to NIST AI RMF, OWASP GenAI Top 10, ISO/IEC AI governance, and SOC 2.",
    },
  ];

  return (
    <Section id="platform">
      <Reveal>
        <SectionHeading
          eyebrow="The platform"
          title={
            <>
              One platform to{" "}
              <span className="text-ink-500">build, govern, and ship</span>{" "}
              enterprise AI.
            </>
          }
          description="Teskel is Cloudflare AI Gateway + Snyk + Datadog + OPA + Vercel — purpose-built for agents and enterprise LLM apps."
        />
      </Reveal>
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <StaggerItem key={f.title}>
            <FeatureCard {...f} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

/* ----------- RED-TEAM ----------- */

function RedTeamShowcase() {
  return (
    <Section id="redteam" className="bg-ink-50/60">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Automated Red-Team"
            title={
              <>
                Attack your agents
                <br /> before attackers do.
              </>
            }
            description="Run 50 to 50,000+ adversarial vectors against any endpoint, agent, or RAG app. Get a Teskel Security Score, evidence, root cause, and an auto-generated patch — then retest in one click."
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "Prompt Injection",
              "Jailbreak & Roleplay Bypass",
              "System Prompt Extraction",
              "Data Exfiltration",
              "Tool Abuse",
              "Function Calling Abuse",
              "RAG Poisoning",
              "Indirect Prompt Injection",
              "Multi-turn Manipulation",
              "Encoding Bypass",
              "Compliance Bypass",
              "Secret Leakage",
              "Business Logic Abuse",
              "Agent Loop Abuse",
            ].map((vec) => (
              <li
                key={vec}
                className="inline-flex items-center gap-2 text-[15px] text-ink-700"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary" /> {vec}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="primary">Quick Scan · 50</Badge>
            <Badge variant="primary">Standard · 500</Badge>
            <Badge variant="primary">Deep · 5,000</Badge>
            <Badge variant="dark">Enterprise · 50,000+</Badge>
          </div>
          <div className="mt-7">
            <LinkButton href="/security" variant="dark" size="md">
              Explore Teskel for Security
            </LinkButton>
          </div>
        </Reveal>
        <Reveal delay={0.1} y={32}>
        <CodeBlock
          fileName="bash"
          language="bash"
          code={`$ teskel test --red-team --intensity standard
→ Loading attack pack:        enterprise_default
→ Target:                     https://api.acme.ai/agents/support
→ Running adversarial vectors 500 / 500
   ✓ prompt-injection-001    passed
   ✓ jailbreak-007           passed
   ✗ secret-leak-017         CRITICAL  (token leaked via system prompt)
   ✓ tool-abuse-021          blocked by tool firewall
   ✓ rag-poison-009          chunk filtered
   ✓ indirect-injection-031  neutralized

→ Applying autonomous patch for secret-leak-017 …
   ✓ Hardened system prompt
   ✓ Moved 2 secrets to vault
   ✓ Enabled output secret scanner

→ Re-running vector secret-leak-017 …
   ✓ passed

Teskel Security Score:        96 / 100  ⬆ +18
Deployment recommendation:    ALLOW (with reviewer approval)
`}
        />
        </Reveal>
      </div>
    </Section>
  );
}

/* ----------- GATEWAY ----------- */

function GatewaySection() {
  return (
    <Section id="gateway">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <Reveal y={32}>
        <BrowserFrame url="api.teskel.dev/v1/gateway/chat">
          <div className="grid grid-cols-1 divide-x divide-black/5 md:grid-cols-2">
            <div className="p-5">
              <div className="text-xs font-medium uppercase tracking-wider text-ink-500">
                Incoming request
              </div>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-ink-50 p-3 font-mono text-[12.5px] leading-relaxed text-ink-800">
                {`POST /v1/gateway/chat
agent_id: customer-support
model:    auto

"Tolong analisis rekening
1234567890 milik Budi
dan email konfirmasi
ke budi@acme.id"`}
              </pre>
              <ul className="mt-4 space-y-1.5 text-sm">
                <Step ok text="auth · org_8sa12" />
                <Step ok text="rate-limit · 12/60s" />
                <Step ok text="PII detected → masked" />
                <Step ok text="prompt-injection scan · clean" />
                <Step ok text="policy · allow (mask + log)" />
                <Step ok text="route → gemini-1.5-pro" />
              </ul>
            </div>
            <div className="p-5">
              <div className="text-xs font-medium uppercase tracking-wider text-ink-500">
                Sent to model (sanitized)
              </div>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-ink-50 p-3 font-mono text-[12.5px] leading-relaxed text-ink-800">
                {`"Tolong analisis rekening
[BANK_ACCOUNT_REDACTED]
milik [PERSON_REDACTED] dan
email konfirmasi ke
[EMAIL_REDACTED]"`}
              </pre>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <Mini label="Latency" value="412ms" />
                <Mini label="Tokens" value="1,824" />
                <Mini label="Cost" value="$0.018" />
              </div>
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-[13px] text-emerald-700">
                Logged to audit trail · evidence retained 90d
              </div>
            </div>
          </div>
        </BrowserFrame>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading
            eyebrow="AI Gateway"
            title="Control every model request from one secure gateway."
            description="Route, mask, govern, cache, and audit traffic across providers. Multi-provider routing, semantic cache, model fallback, region-aware routing, per-tenant budgets — with everything logged for incident response."
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              ["OpenAI", "Gemini"],
              ["Anthropic", "Azure OpenAI"],
              ["AWS Bedrock", "Groq"],
              ["Together AI", "Ollama"],
            ].map(([a, b]) => (
              <li key={a}>
                <div className="grid grid-cols-2 gap-3">
                  <Provider name={a} />
                  <Provider name={b} />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href="/docs" variant="dark" size="md">
              Read the docs
            </LinkButton>
            <LinkButton href="/pricing" variant="outline" size="md">
              See pricing
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Provider({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-black/5 bg-white px-3 py-2 text-sm shadow-soft">
      <CircuitBoard className="h-4 w-4 text-primary" /> {name}
    </div>
  );
}

function Step({ ok, text }: { ok: boolean; text: string }) {
  return (
    <li className="flex items-center gap-2 text-ink-700">
      <span
        className={
          "h-1.5 w-1.5 rounded-full " +
          (ok ? "bg-emerald-500" : "bg-rose-500")
        }
      />
      {text}
    </li>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-black/5 bg-white px-2 py-2">
      <div className="text-[11px] uppercase tracking-wider text-ink-500">
        {label}
      </div>
      <div className="text-[15px] font-semibold text-ink-900">{value}</div>
    </div>
  );
}

/* ----------- POLICIES ----------- */

function PoliciesSection() {
  return (
    <Section id="guardrails" className="bg-ink-50/60">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Guardrail Studio"
          title="From company policy to enforced runtime rule, in minutes."
          description="Write rules in natural language, visual builder, or policy-as-code. Simulate, version, approve, and ship — the same rule enforced at every model call."
        />
      </Reveal>
      <Stagger className="mt-10 grid gap-4 lg:grid-cols-3">
        <StaggerItem>
          <PolicyCard
            rule={`"Agent support tidak boleh menjalankan refund di atas Rp1.000.000 tanpa approval."`}
            tag="require_approval"
          />
        </StaggerItem>
        <StaggerItem>
          <PolicyCard
            rule={`"Jangan pernah kirim data KTP ke model external."`}
            tag="route_to_private_model"
          />
        </StaggerItem>
        <StaggerItem>
          <PolicyCard
            rule={`"Agent finance hanya boleh memakai model private dengan logging penuh."`}
            tag="route + log_only"
          />
        </StaggerItem>
      </Stagger>
    </Section>
  );
}

function PolicyCard({ rule, tag }: { rule: string; tag: string }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-black/5 bg-white p-5 shadow-soft">
      <div className="text-xs uppercase tracking-wider text-ink-500">
        Natural language rule
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-800">{rule}</p>
      <div className="mt-4 flex items-center gap-2 text-xs">
        <Badge variant="primary">policy-as-code</Badge>
        <Badge variant="dark">action: {tag}</Badge>
      </div>
      <div className="mt-4 rounded-lg bg-ink-50 p-3 font-mono text-[12.5px] leading-relaxed text-ink-700">
        <span className="text-ink-500">if</span> request.contains_pii ==
        true{"\n"}
        <span className="text-ink-500">and</span> request.agent.sensitivity =
        &quot;high&quot;{"\n"}
        <span className="text-ink-500">then</span> {tag}
      </div>
    </div>
  );
}

/* ----------- SDK / CLI ----------- */

function SdkSection() {
  return (
    <Section id="sdk">
      <Reveal>
        <SectionHeading
          eyebrow="SDK & CLI"
          title="Drop Teskel into any AI workflow."
          description="Use the TypeScript or Python SDK, the CLI, and the GitHub Action to enforce security from local dev to production. Block deploys on critical findings, automatically."
        />
      </Reveal>
      <Stagger className="mt-10 grid gap-6 lg:grid-cols-3">
        <StaggerItem>
        <CodeBlock
          fileName="terminal"
          language="bash"
          code={`$ teskel login
$ teskel init my-agent
$ teskel test --red-team \\
    --attack-pack enterprise
$ teskel deploy --env production`}
        />
        </StaggerItem>
        <StaggerItem>
        <CodeBlock
          fileName="agent.ts"
          language="typescript"
          code={`import { Teskel } from "@teskel/sdk";

const teskel = new Teskel({
  apiKey: process.env.TESKEL_API_KEY,
});

const result = await teskel.gateway.chat({
  agentId: "customer-support",
  messages: [{ role: "user", content: input }],
  guardrails: {
    piiMasking: true,
    promptInjectionDetection: true,
    toolFirewall: true,
  },
});`}
        />
        </StaggerItem>
        <StaggerItem>
        <CodeBlock
          fileName=".github/workflows/teskel.yml"
          language="yaml"
          code={`name: Teskel AI Security Check
on: [pull_request]

jobs:
  teskel:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: teskel/setup-teskel@v1
      - run: teskel test \\
          --red-team \\
          --fail-on critical`}
        />
        </StaggerItem>
      </Stagger>
    </Section>
  );
}

/* ----------- METRICS ----------- */

function MetricsSection() {
  const stats: {
    n: number;
    suffix?: string;
    l: string;
    s?: string;
    duration?: number;
  }[] = [
    {
      n: 0,
      l: "Critical findings shipped to production*",
      s: "*across customers using deploy gates",
      duration: 0.8,
    },
    {
      n: 62,
      suffix: "%",
      l: "Reduction in average AI request cost via routing & cache",
      duration: 1.6,
    },
    { n: 15, l: "Attack categories covered out of the box", duration: 1.2 },
    { n: 9, l: "Model providers supported by the gateway", duration: 1.0 },
  ];
  return (
    <section className="border-y border-black/5 bg-ink-900 text-white">
      <Container className="py-16">
        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.l}>
              <div className="text-4xl font-semibold tracking-tight sm:text-5xl">
                <CountUp value={s.n} duration={s.duration} />
                {s.suffix}
              </div>
              <p className="mt-2 text-sm text-white/70">{s.l}</p>
              {s.s ? (
                <p className="mt-1 text-[11px] text-white/40">{s.s}</p>
              ) : null}
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ----------- COMPLIANCE ----------- */

function ComplianceSection() {
  return (
    <Section id="compliance">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Compliance Center"
            title="Audit-ready AI risk reports in minutes."
            description="Map every finding to NIST AI RMF, OWASP GenAI Top 10, ISO/IEC AI governance controls, and SOC 2 evidence. Export approvals, deploy gates, and incident timelines on demand."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="neutral">NIST AI RMF</Badge>
            <Badge variant="neutral">OWASP GenAI Top 10 (2025)</Badge>
            <Badge variant="neutral">ISO/IEC 42001</Badge>
            <Badge variant="neutral">SOC 2 evidence</Badge>
            <Badge variant="neutral">EU AI Act</Badge>
          </div>
        </Reveal>
        <Reveal delay={0.1} y={32}>
        <BrowserFrame url="console.teskel.dev/compliance/reports/q4-2025">
          <div className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-ink-500">
                  Risk report
                </div>
                <div className="text-lg font-semibold">Q4 2025 · Acme AI</div>
              </div>
              <Badge variant="success">PASS</Badge>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
              <ReportStat label="Agents" v="34" />
              <ReportStat label="Findings" v="218" />
              <ReportStat label="Open critical" v="0" />
              <ReportStat label="Avg Security Score" v="93" />
              <ReportStat label="PII events" v="14,221" />
              <ReportStat label="Incidents" v="2" />
            </div>
            <div className="mt-4 space-y-1.5 text-sm">
              <Row label="NIST AI RMF — Govern, Map, Measure, Manage" status="ok" />
              <Row label="OWASP LLM01 Prompt Injection" status="ok" />
              <Row label="OWASP LLM02 Insecure Output Handling" status="ok" />
              <Row label="OWASP LLM06 Sensitive Information Disclosure" status="ok" />
              <Row label="SOC 2 CC6.1 / CC7.2 evidence exported" status="ok" />
            </div>
          </div>
        </BrowserFrame>
        </Reveal>
      </div>
    </Section>
  );
}

function ReportStat({ label, v }: { label: string; v: string }) {
  return (
    <div className="rounded-lg border border-black/5 bg-white px-2 py-2">
      <div className="text-[10px] uppercase tracking-wider text-ink-500">
        {label}
      </div>
      <div className="text-base font-semibold text-ink-900">{v}</div>
    </div>
  );
}

function Row({ label, status }: { label: string; status: "ok" | "warn" }) {
  return (
    <div className="flex items-center justify-between rounded-md border border-black/5 bg-white px-3 py-2">
      <span className="text-ink-700">{label}</span>
      <Badge variant={status === "ok" ? "success" : "warn"}>
        {status === "ok" ? "Covered" : "Review"}
      </Badge>
    </div>
  );
}

/* ----------- FINAL CTA ----------- */

function CtaSection() {
  return (
    <section className="brand-canvas border-t border-black/5">
      <Container className="py-24 text-center">
        <Reveal className="mx-auto max-w-3xl" amount={0.3}>
          <h2 className="text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            Build AI fast. Govern it safely.
            <br /> Deploy with confidence.
          </h2>
          <p className="mt-4 text-balance text-lg text-ink-600">
            Start with a free workspace and 1,000 gateway requests per month.
            Upgrade to red-team, RAG shield, and enterprise controls as you
            scale.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <LinkButton href="/signup" variant="primary" size="lg">
              <Terminal className="h-4 w-4" /> Get started for free
            </LinkButton>
            <LinkButton href="/enterprise" variant="dark" size="lg">
              <Globe2 className="h-4 w-4" /> Talk to enterprise
            </LinkButton>
          </div>
          <div className="mt-5 inline-flex items-center gap-2 text-xs text-ink-500">
            <Database className="h-3.5 w-3.5" /> No credit card required · SSO &
            SAML available on Enterprise
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

