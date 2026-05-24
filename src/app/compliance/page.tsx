import { Container, Section, SectionHeading } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { LinkButton } from "@/components/LinkButton";
import { CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Compliance",
  description:
    "Teskel maps to NIST AI RMF, OWASP GenAI Top 10, ISO/IEC 42001, SOC 2, EU AI Act, and HIPAA — with audit-ready evidence.",
};

const frameworks: { name: string; status: string; description: string }[] = [
  {
    name: "NIST AI RMF",
    status: "Aligned",
    description:
      "Govern, Map, Measure, Manage. Teskel implements continuous measurement (red-team, observability), enforced management (policies, tool firewall), and governance (audit logs, approvals).",
  },
  {
    name: "OWASP GenAI Top 10 (2025)",
    status: "Covered",
    description:
      "Default controls for prompt injection, insecure output handling, training data poisoning, model DoS, supply chain, sensitive information disclosure, and more.",
  },
  {
    name: "ISO/IEC 42001",
    status: "Aligned",
    description:
      "AI management system requirements: leadership, planning, support, operation, performance evaluation, and improvement.",
  },
  {
    name: "SOC 2 (Type II)",
    status: "Type II",
    description:
      "Annual SOC 2 Type II audit. Quarterly evidence packs available to customers under NDA.",
  },
  {
    name: "EU AI Act",
    status: "Tooling",
    description:
      "Risk classification, transparency, and human oversight controls for high-risk AI systems.",
  },
  {
    name: "HIPAA",
    status: "BAA available",
    description:
      "PHI masking, audit logging, and Business Associate Agreement for healthcare customers.",
  },
  {
    name: "GDPR",
    status: "Compliant",
    description:
      "EU data residency, DPA, sub-processor list, and right-to-erasure tooling.",
  },
  {
    name: "PCI DSS",
    status: "Supportive",
    description:
      "PAN masking, tokenization, and cardholder-data redaction for agents touching payments.",
  },
];

export default function CompliancePage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-20 sm:py-24">
          <Badge variant="dark">Compliance</Badge>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            Speak the language your auditors already use.
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-lg text-ink-600">
            Map every finding, policy, and incident to the frameworks your
            organization is measured against. Export evidence on demand.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href="/contact" variant="primary" size="lg">
              Request evidence pack
            </LinkButton>
            <LinkButton href="/docs" variant="dark" size="lg">
              See documentation
            </LinkButton>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading eyebrow="Frameworks" title="Coverage at a glance." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {frameworks.map((f) => (
            <div
              key={f.name}
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <div className="text-base font-semibold text-ink-900">
                  {f.name}
                </div>
                <Badge variant="success">
                  <CheckCircle2 className="h-3 w-3" /> {f.status}
                </Badge>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <div className="rounded-3xl bg-ink-900 p-10 text-white">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Need a custom evidence pack?
          </h2>
          <p className="mt-3 max-w-xl text-white/70">
            We tailor reports for industry-specific frameworks: MAS TRMG (SG),
            BI PADG (ID), HKMA (HK), and more.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="/contact" variant="primary" size="lg">
              Talk to compliance
            </LinkButton>
            <LinkButton href="/enterprise" variant="secondary" size="lg">
              See enterprise plan
            </LinkButton>
          </div>
        </div>
      </Section>
    </>
  );
}
