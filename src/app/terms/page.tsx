import { Container, Section } from "@/components/Section";
import { Badge } from "@/components/Badge";

export const metadata = {
  title: "Terms",
  description: "Terms of service for the Teskel platform.",
};

export default function TermsPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-14">
          <Badge variant="dark">Legal</Badge>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-ink-600">Last updated: May 24, 2026</p>
        </Container>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-6 text-[15px] leading-relaxed text-ink-700">
          <P heading="1. Acceptance of terms">
            By accessing or using the Teskel platform you agree to these terms.
            If you are using Teskel on behalf of an organization, you confirm
            you are authorized to bind that organization.
          </P>
          <P heading="2. Service description">
            Teskel provides an AI security control plane, including the AI
            Gateway, Red-Team Engine, Guardrail Studio, Tool Firewall, RAG
            Shield, Sandbox Runtime, Compliance Center, and related SDK / CLI
            tooling.
          </P>
          <P heading="3. Acceptable use">
            You agree not to use Teskel to facilitate unlawful activity, to
            attack systems you do not own or have permission to test, or to
            attempt to circumvent the security of the service itself.
          </P>
          <P heading="4. Customer data">
            Customer data remains owned by you. We process it solely to deliver
            and improve the service in line with the privacy policy and any
            applicable Data Processing Addendum.
          </P>
          <P heading="5. Service levels">
            Enterprise plans include a 99.9% monthly uptime SLA with credits for
            unmet objectives. See the SLA document attached to your Master
            Services Agreement.
          </P>
          <P heading="6. Termination">
            Either party may terminate for material breach with 30 days' notice
            and cure period. You may also terminate at any time by closing your
            workspace.
          </P>
          <P heading="7. Contact">
            Questions about these terms? Email{" "}
            <a href="mailto:legal@teskel.dev" className="text-primary">
              legal@teskel.dev
            </a>
            .
          </P>
        </div>
      </Section>
    </>
  );
}

function P({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="text-xl font-semibold text-ink-900">{heading}</h2>
      <p className="mt-2 text-ink-700">{children}</p>
    </div>
  );
}
