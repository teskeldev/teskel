import { Container, Section, SectionHeading } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { LinkButton } from "@/components/LinkButton";

export const metadata = {
  title: "About",
  description:
    "Teskel was founded to make AI deployment safe by default. Learn about our mission, team, and where we're going.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-20 sm:py-24">
          <Badge variant="dark">About</Badge>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            We're building the security layer for every AI agent.
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-lg text-ink-600">
            AI is moving from chatbots to autonomous agents. The risks shift
            from "is the model smart enough" to "can attackers turn the model
            against your business." Teskel exists to make those risks
            manageable.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Our mission"
              title="Make safe AI the default."
              description="We believe enterprise AI deserves the same engineering rigor as any production system — observability, governance, supply-chain integrity, and continuous adversarial testing. We're building Teskel to make all of that obvious and easy."
            />
          </div>
          <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
            <div className="text-xs uppercase tracking-wider text-ink-500">
              By the numbers
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <Stat v="2024" l="Founded" />
              <Stat v="22" l="Teammates" />
              <Stat v="11" l="Countries" />
              <Stat v="3" l="Regions live" />
              <Stat v="15" l="Attack categories" />
              <Stat v="9" l="Model providers" />
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <SectionHeading
          eyebrow="Backed by"
          title="Builders who've shipped security at scale."
        />
        <p className="mt-4 max-w-3xl text-ink-600">
          We're backed by operators and angels from Cloudflare, Snyk, Datadog,
          Vercel, and leading APAC and global cybersecurity funds. Our
          investors have helped scale the products our customers already
          trust.
        </p>
      </Section>

      <Section>
        <div className="rounded-3xl bg-ink-900 p-10 text-white">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Want to work with us?
          </h2>
          <p className="mt-3 max-w-xl text-white/70">
            We're hiring across engineering, security research, design, and
            go-to-market.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LinkButton href="/careers" variant="primary" size="lg">
              See open roles
            </LinkButton>
            <LinkButton href="/contact" variant="secondary" size="lg">
              Say hello
            </LinkButton>
          </div>
        </div>
      </Section>
    </>
  );
}

function Stat({ v, l }: { v: string; l: string }) {
  return (
    <div className="rounded-xl border border-black/5 bg-ink-50/60 p-3">
      <div className="text-2xl font-semibold tracking-tight text-ink-900">
        {v}
      </div>
      <div className="text-xs text-ink-500">{l}</div>
    </div>
  );
}
