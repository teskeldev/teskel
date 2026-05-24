import { Container, Section, SectionHeading } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { LinkButton } from "@/components/LinkButton";
import { MapPin, Briefcase, Clock } from "lucide-react";

export const metadata = {
  title: "Careers",
  description:
    "Work with us on the AI security control plane. Open roles in engineering, security research, design, and go-to-market.",
};

const roles: {
  title: string;
  team: string;
  location: string;
  type: string;
}[] = [
  {
    title: "Senior Backend Engineer · AI Gateway",
    team: "Platform",
    location: "Jakarta · Singapore · Remote APAC",
    type: "Full-time",
  },
  {
    title: "Adversarial ML Researcher",
    team: "Security Research",
    location: "Remote · Global",
    type: "Full-time",
  },
  {
    title: "Senior Frontend Engineer · Console",
    team: "Product",
    location: "Jakarta · Remote APAC",
    type: "Full-time",
  },
  {
    title: "Site Reliability Engineer",
    team: "Infrastructure",
    location: "Remote · Global",
    type: "Full-time",
  },
  {
    title: "Solutions Engineer · Enterprise",
    team: "Go-to-Market",
    location: "Singapore · Jakarta · Remote APAC",
    type: "Full-time",
  },
  {
    title: "Product Designer",
    team: "Design",
    location: "Remote · Global",
    type: "Full-time",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-20 sm:py-24">
          <Badge variant="dark">Careers</Badge>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            Help us secure the AI agents the world is shipping.
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-lg text-ink-600">
            We're a small, distributed team building the security layer for
            enterprise AI. We hire for craft, ownership, and the appetite to
            ship things that matter.
          </p>
          <div className="mt-7">
            <LinkButton href="/contact" variant="primary" size="lg">
              Open a conversation
            </LinkButton>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeading eyebrow="Values" title="How we work." />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Value
            title="Default to secure"
            body="Every product decision starts with: what would an attacker do? We bias to safe defaults — always."
          />
          <Value
            title="Ship the boring thing"
            body="Audit logs, SCIM, retention, SBOMs. Boring infrastructure earns enterprise trust."
          />
          <Value
            title="Distributed, async, kind"
            body="We work across timezones. We over-communicate in writing and protect deep work."
          />
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <SectionHeading eyebrow="Open roles" title="We're hiring." />
        <div className="mt-8 grid gap-3">
          {roles.map((r) => (
            <div
              key={r.title}
              className="flex flex-col gap-3 rounded-2xl border border-black/5 bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="text-lg font-semibold text-ink-900">
                  {r.title}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-ink-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5" /> {r.team}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" /> {r.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> {r.type}
                  </span>
                </div>
              </div>
              <LinkButton href="/contact" variant="dark" size="md">
                Apply
              </LinkButton>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

function Value({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
      <div className="text-lg font-semibold text-ink-900">{title}</div>
      <p className="mt-2 text-[15px] text-ink-600">{body}</p>
    </div>
  );
}
