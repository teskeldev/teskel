import {
  Bug,
  Crosshair,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Siren,
  Wand2,
} from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/Section";
import { FeatureCard } from "@/components/FeatureCard";
import { LinkButton } from "@/components/LinkButton";
import { Badge } from "@/components/Badge";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = {
  title: "Teskel for Security",
  description:
    "Automated red-teaming, data shield, RAG shield, tool firewall, and incident response — built for AppSec and SecOps teams.",
};

export default function SecurityPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-20 sm:py-24">
          <Badge variant="dark">Teskel for Security</Badge>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            The AI security toolkit your AppSec team has been asking for.
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-lg text-ink-600">
            From automated red-team and DLP to tool firewall, incident response,
            and supply-chain controls — Teskel ships the controls security teams
            already speak.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href="/signup" variant="primary" size="lg">
              Run a red-team scan
            </LinkButton>
            <LinkButton href="/contact" variant="dark" size="lg">
              Talk to AppSec
            </LinkButton>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Capabilities"
          title="Coverage for the OWASP GenAI Top 10 and beyond."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={<Crosshair className="h-4 w-4" />}
            title="Automated Red-Team"
            description="15 attack categories: prompt injection, jailbreak, RAG poisoning, secret leakage, business logic abuse, agent loop abuse, and more."
          />
          <FeatureCard
            icon={<Lock className="h-4 w-4" />}
            title="Data Shield (DLP)"
            description="Detect and mask KTP, NPWP, PAN, IBAN, JWT, private keys, medical records, and salary data with seven action modes."
          />
          <FeatureCard
            icon={<ShieldCheck className="h-4 w-4" />}
            title="RAG Shield"
            description="Detect indirect prompt injection inside documents, enforce source trust scores, and block poisoned chunks before retrieval."
          />
          <FeatureCard
            icon={<Wand2 className="h-4 w-4" />}
            title="Tool Firewall"
            description="Allowlist, deny, validate, simulate, and require human approval for dangerous tool calls like refunds or deletions."
          />
          <FeatureCard
            icon={<Bug className="h-4 w-4" />}
            title="AI Supply Chain"
            description="Sign agents and prompt packs (Sigstore), generate AI-BOM, and track dataset provenance with SLSA-style attestations."
          />
          <FeatureCard
            icon={<Siren className="h-4 w-4" />}
            title="Incident Response"
            description="Critical alerts, attack evidence, one-click agent kill switch, API key revocation, and postmortem export."
          />
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Incident response"
              title="When something goes wrong, you're already prepared."
              description="Teskel doesn't just log incidents — it contains them. Disable agents, revoke keys, route to private models, and notify your SOC in one click."
            />
            <ul className="mt-6 space-y-3 text-[15px] text-ink-700">
              {[
                "One-click agent disable",
                "Revoke API keys org-wide",
                "Force private model routing",
                "Slack / PagerDuty / Opsgenie notifications",
                "Auto-generated postmortem in Markdown",
                "Streaming SIEM export",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />{" "}
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <CodeBlock
            fileName="incident.md"
            language="markdown"
            code={`# Incident TSK-1042 · Severity: HIGH
Detected: prompt-injection on agent customer-support
First seen: 2026-05-24 11:08:02 UTC

## Timeline
11:08:02  attack vector matched signature pi-031
11:08:02  policy: block + alert_security_team
11:08:03  alert dispatched to #sec-incidents (Slack)
11:08:04  attacker IP added to suspicion list
11:08:30  3 follow-up vectors blocked
11:09:00  on-call paged via PagerDuty

## Containment
- Agent customer-support rotated to safe prompt
- 1 API key revoked
- Routing forced to private model for 24h

## Evidence
- 14 attack prompts captured (s3://teskel/audit/...)
- 14 model responses blocked at gateway
- 0 PII leaked

## Recommended patch
- Harden system prompt section 4.2
- Re-run red-team standard scan post-deploy`}
          />
        </div>
      </Section>

      <Section>
        <SectionHeading
          align="center"
          eyebrow="Framework coverage"
          title="Speak the language your auditors already use."
        />
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {[
            "OWASP GenAI Top 10 (2025)",
            "NIST AI RMF",
            "ISO/IEC 42001",
            "SOC 2 Type II",
            "EU AI Act",
            "HIPAA",
            "GDPR",
            "PCI DSS",
            "MAS TRMG",
            "BI PADG",
          ].map((f) => (
            <Badge key={f} variant="neutral">
              {f}
            </Badge>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <LinkButton href="/contact" variant="primary" size="lg">
            Book a security review
          </LinkButton>
        </div>
      </Section>
    </>
  );
}
