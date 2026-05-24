import {
  Lock,
  ShieldCheck,
  Globe2,
  Users,
  Building2,
  ClipboardCheck,
  KeyRound,
  Layers,
  ServerCog,
  FileBadge,
} from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/Section";
import { FeatureCard } from "@/components/FeatureCard";
import { LinkButton } from "@/components/LinkButton";
import { Badge } from "@/components/Badge";
import { BrowserFrame } from "@/components/BrowserFrame";

export const metadata = {
  title: "Enterprise",
  description:
    "Teskel for Enterprise: SSO/SAML, dedicated tenant, on-prem and private cloud, audit logs, custom policy packs, SLA, and dedicated support.",
};

export default function EnterprisePage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-20 sm:py-28">
          <Badge variant="dark">Enterprise</Badge>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            The security control plane your CISO can sign off on.
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-lg text-ink-600">
            Teskel Enterprise gives platform and security teams a single
            governed surface for every AI agent and LLM app — with SSO, RBAC,
            dedicated tenancy, SIEM integration, and on-prem deployment.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <LinkButton href="/contact" variant="primary" size="lg">
              Book a demo
            </LinkButton>
            <LinkButton href="/pricing" variant="dark" size="lg">
              Compare plans
            </LinkButton>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Built for security and platform teams"
          title="Everything your enterprise needs to deploy AI safely."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon={<KeyRound className="h-4 w-4" />}
            title="SSO & SAML / SCIM"
            description="Okta, Azure AD, Google Workspace, Auth0, JumpCloud. SCIM-based provisioning and just-in-time access."
          />
          <FeatureCard
            icon={<Users className="h-4 w-4" />}
            title="Granular RBAC"
            description="Org, team, project, and agent-level roles. Separate developer, reviewer, security, and auditor permissions."
          />
          <FeatureCard
            icon={<ClipboardCheck className="h-4 w-4" />}
            title="Tamper-evident audit logs"
            description="Every action signed, retained, and exportable to Splunk, Datadog, Sumo Logic, or any SIEM via webhook."
          />
          <FeatureCard
            icon={<ServerCog className="h-4 w-4" />}
            title="Dedicated tenant"
            description="Single-tenant data plane in your region of choice — US, EU, APAC, or your own VPC."
          />
          <FeatureCard
            icon={<Building2 className="h-4 w-4" />}
            title="On-prem & private cloud"
            description="Run the full Teskel stack in your AWS, GCP, Azure, or air-gapped environment with the same console."
          />
          <FeatureCard
            icon={<Lock className="h-4 w-4" />}
            title="Customer-managed keys"
            description="BYOK with AWS KMS, GCP KMS, HashiCorp Vault, or Azure Key Vault for every secret and credential."
          />
          <FeatureCard
            icon={<Layers className="h-4 w-4" />}
            title="Private model routing"
            description="Force high-sensitivity traffic to your private endpoints. Block external models per policy."
          />
          <FeatureCard
            icon={<Globe2 className="h-4 w-4" />}
            title="Region & data residency"
            description="EU-only routing, ID/SG/JP data residency, and per-tenant retention windows."
          />
          <FeatureCard
            icon={<FileBadge className="h-4 w-4" />}
            title="Compliance evidence"
            description="One-click export for SOC 2, ISO 42001, NIST AI RMF, OWASP GenAI Top 10, and EU AI Act."
          />
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Security commitments"
              title="Default-private. Default-encrypted. Default-auditable."
              description="We treat customer data as sensitive by default. No training on your prompts, no third-party telemetry pipelines, and a documented incident response SLA."
            />
            <ul className="mt-6 space-y-3 text-[15px] text-ink-700">
              {[
                "AES-256 at rest, TLS 1.3 in transit",
                "Penetration tested annually by independent firm",
                "Vulnerability disclosure program",
                "Bug bounty for security researchers",
                "Sub-processor list published and notified",
                "Vendor risk questionnaires answered within 5 business days",
                "Quarterly SOC 2 evidence packs",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <BrowserFrame url="console.teskel.dev/settings/security">
            <div className="p-5">
              <div className="text-xs uppercase tracking-wider text-ink-500">
                Org security posture
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {[
                  ["SSO via Okta", "Enabled"],
                  ["SCIM provisioning", "Enabled"],
                  ["Audit log → Splunk", "Streaming"],
                  ["CMK via AWS KMS", "Active"],
                  ["Region", "eu-west-1"],
                  ["Retention", "365 days"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between rounded-md border border-black/5 bg-white px-3 py-2 text-sm"
                  >
                    <span className="text-ink-600">{k}</span>
                    <Badge variant="success">{v}</Badge>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-[13px] text-emerald-700">
                12 of 12 enterprise controls satisfied — last reviewed 2 hours
                ago.
              </div>
            </div>
          </BrowserFrame>
        </div>
      </Section>

      <Section>
        <SectionHeading
          align="center"
          eyebrow="Talk to us"
          title="Tell us about your AI program."
          description="Most teams onboard in under two weeks — including SSO, audit log streaming, and a custom policy pack tailored to your industry."
        />
        <div className="mt-8 flex justify-center gap-3">
          <LinkButton href="/contact" variant="primary" size="lg">
            Book enterprise demo
          </LinkButton>
          <LinkButton href="/docs" variant="outline" size="lg">
            Read the docs
          </LinkButton>
        </div>
      </Section>
    </>
  );
}
