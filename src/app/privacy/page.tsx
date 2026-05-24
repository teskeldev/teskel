import { Container, Section } from "@/components/Section";
import { Badge } from "@/components/Badge";

export const metadata = {
  title: "Privacy",
  description: "How Teskel collects, uses, and protects information.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-14">
          <Badge variant="dark">Legal</Badge>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-ink-600">Last updated: May 24, 2026</p>
        </Container>
      </section>

      <Section>
        <div className="prose mx-auto max-w-3xl">
          <Doc />
        </div>
      </Section>
    </>
  );
}

function Doc() {
  return (
    <div className="space-y-6 text-[15px] leading-relaxed text-ink-700">
      <P heading="Summary">
        Teskel provides an AI security platform. We collect only the
        information needed to operate the service, secure your data, and
        respond to requests. We do not train AI models on customer prompts or
        responses, ever.
      </P>
      <P heading="Information we collect">
        Account information (name, email, organization), workspace and agent
        configuration, billing details, and telemetry necessary to operate the
        gateway and red-team engine.
      </P>
      <P heading="Customer content">
        Prompts and responses routed through the gateway are processed to apply
        policies, masking, and logging. Content is encrypted in transit and at
        rest. Retention is set per your workspace policy.
      </P>
      <P heading="Sub-processors">
        We maintain a public sub-processor list and notify customers at least
        30 days before adding a new sub-processor.
      </P>
      <P heading="Your rights">
        You may request access, deletion, or export of your data at any time.
        Contact privacy@teskel.dev with your request.
      </P>
      <P heading="Contact">
        Questions about this policy? Email{" "}
        <a href="mailto:privacy@teskel.dev" className="text-primary">
          privacy@teskel.dev
        </a>
        .
      </P>
    </div>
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
