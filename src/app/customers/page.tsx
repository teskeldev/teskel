import { Container, Section, SectionHeading } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { LinkButton } from "@/components/LinkButton";
import { LogoCloud } from "@/components/LogoCloud";
import { Quote, Building2, Shield, Activity } from "lucide-react";

export const metadata = {
  title: "Customers",
  description:
    "How fast-moving teams use Teskel to red-team, govern, and ship AI agents securely.",
};

const stories: {
  company: string;
  industry: string;
  title: string;
  body: string;
  metric: { v: string; l: string }[];
  quote: { text: string; author: string };
}[] = [
  {
    company: "Mira Finance",
    industry: "Fintech · Indonesia",
    title:
      "From 38 critical findings to zero in 3 weeks, across 14 customer-facing agents.",
    body: "Mira moved its customer-support and underwriting agents behind Teskel Gateway, ran 5,000 red-team vectors per release, and routed PII-bearing prompts to a private model.",
    metric: [
      { v: "0", l: "Critical findings in production" },
      { v: "58%", l: "Reduction in model spend" },
      { v: "12d", l: "Audit-evidence prep time → hours" },
    ],
    quote: {
      text: "Teskel turned every release into a security checkpoint we can actually defend to our regulator.",
      author: "Head of Platform Security, Mira Finance",
    },
  },
  {
    company: "Nimbus Health",
    industry: "Healthcare · US",
    title:
      "PHI never leaves the network — even when clinicians prompt external models.",
    body: "Nimbus enforced a Teskel policy: any prompt touching PHI is rerouted to a private endpoint and tokenized before leaving the cluster. HIPAA evidence is exported quarterly.",
    metric: [
      { v: "100%", l: "PHI traffic routed privately" },
      { v: "1.4M", l: "Sensitive masks per month" },
      { v: "SOC 2", l: "Type II refresh in 4 days" },
    ],
    quote: {
      text: "We finally have a single audit trail for clinicians using AI — across every team and every model.",
      author: "Chief Information Security Officer, Nimbus Health",
    },
  },
  {
    company: "Loopstack",
    industry: "Developer Tools · Global",
    title:
      "Shipped 9 agents to production with a deploy gate that blocks critical findings automatically.",
    body: "Loopstack added Teskel's GitHub Action to every PR. Critical findings now block deploys, and patches are generated and re-tested in CI before merge.",
    metric: [
      { v: "9", l: "Production agents shipped" },
      { v: "32%", l: "Faster review cycle" },
      { v: "0", l: "Unscanned production deploys" },
    ],
    quote: {
      text: "It's like Snyk for our AI agents. If a finding is critical, the PR can't merge — that's the bar we wanted.",
      author: "Staff Engineer, Loopstack",
    },
  },
];

export default function CustomersPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-20 sm:py-24">
          <Badge variant="dark">Customers</Badge>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            Teams shipping AI safely, at scale.
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-lg text-ink-600">
            From fintech and healthcare to developer tools — security, platform,
            and AI teams use Teskel as the control plane for every agent they
            ship.
          </p>
          <div className="mt-10">
            <LogoCloud />
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10">
          {stories.map((s, i) => (
            <article
              key={s.company}
              className="grid gap-6 rounded-3xl border border-black/5 bg-white p-6 shadow-soft sm:p-8 lg:grid-cols-[1.2fr_1fr]"
            >
              <div>
                <div className="flex items-center gap-2 text-sm text-ink-500">
                  <Building2 className="h-4 w-4" /> {s.company} · {s.industry}
                </div>
                <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
                  {s.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
                  {s.body}
                </p>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {s.metric.map((m) => (
                    <div
                      key={m.l}
                      className="rounded-xl border border-black/5 bg-ink-50/60 p-3"
                    >
                      <div className="text-xl font-semibold tracking-tight text-ink-900">
                        {m.v}
                      </div>
                      <div className="mt-1 text-xs text-ink-500">{m.l}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-5">
                  <LinkButton
                    href="/contact"
                    variant={i === 1 ? "primary" : "dark"}
                    size="md"
                  >
                    Read full case study
                  </LinkButton>
                </div>
              </div>
              <figure className="flex h-full flex-col justify-between rounded-2xl bg-ink-900 p-6 text-white">
                <Quote className="h-6 w-6 opacity-50" />
                <blockquote className="text-lg leading-relaxed">
                  “{s.quote.text}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-white/70">
                  — {s.quote.author}
                </figcaption>
              </figure>
            </article>
          ))}
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <SectionHeading
          align="center"
          eyebrow="Why teams choose Teskel"
          title="One platform, every layer of AI security."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Pillar
            icon={<Shield className="h-4 w-4" />}
            title="Defense in depth"
            description="Gateway, guardrails, tool firewall, sandbox, and DLP — composed into a single, governed control plane."
          />
          <Pillar
            icon={<Activity className="h-4 w-4" />}
            title="Always-on assurance"
            description="Continuous red-team in CI plus runtime telemetry mean you can ship to production without crossing your fingers."
          />
          <Pillar
            icon={<Building2 className="h-4 w-4" />}
            title="Enterprise-ready"
            description="SSO, RBAC, audit logs, on-prem, dedicated tenancy, and SOC 2 / NIST evidence built in."
          />
        </div>
        <div className="mt-10 flex justify-center">
          <LinkButton href="/contact" variant="primary" size="lg">
            Talk to our team
          </LinkButton>
        </div>
      </Section>
    </>
  );
}

function Pillar({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-white">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink-900">{title}</h3>
      <p className="mt-2 text-[15px] text-ink-600">{description}</p>
    </div>
  );
}
