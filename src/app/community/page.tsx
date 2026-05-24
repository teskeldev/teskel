import { Container, Section, SectionHeading } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { LinkButton } from "@/components/LinkButton";
import { Github, MessageCircle, Slack, Users, BookOpen, Newspaper } from "lucide-react";

export const metadata = {
  title: "Community",
  description:
    "Join the Teskel community — Slack, Discord, GitHub, office hours, and open-source policy packs.",
};

export default function CommunityPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-20 sm:py-24">
          <Badge variant="dark">Community</Badge>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl md:text-6xl">
            Talk to people building safer AI.
          </h1>
          <p className="mt-5 max-w-2xl text-balance text-lg text-ink-600">
            Share attack patterns, swap policy packs, and get help from
            engineers, security researchers, and the Teskel team.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Channel
            icon={<Slack className="h-4 w-4" />}
            title="Slack community"
            description="Get answers from the team and 1,800+ practitioners. Channels for #red-team, #policies, #gateway, and #compliance."
            cta="Join Slack"
            href="https://slack.teskel.dev"
          />
          <Channel
            icon={<MessageCircle className="h-4 w-4" />}
            title="Discord"
            description="Casual conversations, attack-pattern of the week, and live red-team replays."
            cta="Join Discord"
            href="https://discord.gg/teskel"
          />
          <Channel
            icon={<Github className="h-4 w-4" />}
            title="GitHub"
            description="SDKs, CLI, GitHub Action, and open-source policy packs. Issues and PRs welcome."
            cta="Open GitHub"
            href="https://github.com/teskeldev"
          />
          <Channel
            icon={<Users className="h-4 w-4" />}
            title="Office hours"
            description="Weekly office hours with the founders. Bring an agent, a policy, or a problem."
            cta="Reserve a slot"
            href="/contact"
          />
          <Channel
            icon={<BookOpen className="h-4 w-4" />}
            title="Policy library"
            description="Open-source policy packs for finance, healthcare, HR, legal, support, and developer agents."
            cta="Browse policies"
            href="https://github.com/teskeldev/policy-packs"
          />
          <Channel
            icon={<Newspaper className="h-4 w-4" />}
            title="Newsletter"
            description="Monthly recap on AI security incidents, attack patterns, and product updates."
            cta="Subscribe"
            href="/blog"
          />
        </div>
      </Section>

      <Section className="bg-ink-50/60">
        <SectionHeading
          align="center"
          eyebrow="Code of conduct"
          title="Friendly, rigorous, and inclusive."
          description="Be kind. Disclose findings responsibly. Don't share live attack payloads against real production systems without permission."
        />
        <div className="mt-8 flex justify-center">
          <LinkButton href="/contact" variant="primary" size="lg">
            Contact community team
          </LinkButton>
        </div>
      </Section>
    </>
  );
}

function Channel({
  icon,
  title,
  description,
  cta,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  cta: string;
  href: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-soft">
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-ink-900 text-white">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink-900">{title}</h3>
      <p className="mt-2 flex-1 text-[15px] text-ink-600">{description}</p>
      <div className="mt-5">
        <LinkButton href={href} variant="dark" size="md">
          {cta}
        </LinkButton>
      </div>
    </div>
  );
}
