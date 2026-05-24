import Link from "next/link";
import { Container, Section } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Blog",
  description:
    "Notes from the Teskel team on AI security, red-teaming, governance, and shipping LLM apps safely.",
};

const posts: {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tag: string;
  read: string;
}[] = [
  {
    slug: "introducing-teskel-redteam-v2",
    title: "Introducing Teskel Red-Team v2: deeper coverage, autonomous patches",
    excerpt:
      "We retired the rule-based scanner and rebuilt the engine around adversarial agents. Here's what changed, how it works, and what the new Security Score means.",
    date: "May 12, 2026",
    author: "Teskel team",
    tag: "Product",
    read: "8 min",
  },
  {
    slug: "owasp-genai-top-10-2025-recap",
    title: "OWASP GenAI Top 10 (2025): a practical recap for AppSec teams",
    excerpt:
      "Prompt injection is still number one. We walk through every category, common real-world failure modes, and how Teskel maps to each.",
    date: "April 30, 2026",
    author: "Indra K.",
    tag: "Research",
    read: "12 min",
  },
  {
    slug: "secure-defaults-for-rag",
    title: "Secure defaults for RAG: 7 things to ship before going to prod",
    excerpt:
      "Indirect prompt injection, source trust, chunk-level permissions, citation enforcement. A field guide from incidents we've seen and stopped.",
    date: "April 18, 2026",
    author: "Maria S.",
    tag: "Engineering",
    read: "9 min",
  },
  {
    slug: "ai-supply-chain-sigstore",
    title: "Signing agents like software: AI supply chain with Sigstore + SLSA",
    excerpt:
      "Prompts, policies, datasets, and tools all drift. Here's how Teskel uses Sigstore-style attestations to keep your agents tamper-evident.",
    date: "April 03, 2026",
    author: "Teskel team",
    tag: "Security",
    read: "7 min",
  },
  {
    slug: "tool-firewall-deep-dive",
    title: "Tool Firewall, explained: stopping unsafe function calls",
    excerpt:
      "Models love to call dangerous tools. We dig into how Teskel scores tool risk, enforces argument validation, and routes high-risk calls to approvers.",
    date: "March 21, 2026",
    author: "Ben A.",
    tag: "Product",
    read: "6 min",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-16">
          <Badge variant="dark">Blog</Badge>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            Notes from the Teskel team.
          </h1>
          <p className="mt-3 max-w-2xl text-balance text-lg text-ink-600">
            Research, engineering deep-dives, and product updates from the
            people building the AI security control plane.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-4">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog`}
              className="group grid items-center gap-6 rounded-2xl border border-black/5 bg-white p-6 shadow-soft transition hover:shadow-ring sm:grid-cols-[1fr_auto]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
                  <Badge variant="neutral">{p.tag}</Badge>
                  <span>{p.date}</span>
                  <span>·</span>
                  <span>{p.read} read</span>
                  <span>·</span>
                  <span>{p.author}</span>
                </div>
                <h2 className="mt-3 text-balance text-xl font-semibold tracking-tight text-ink-900 sm:text-2xl">
                  {p.title}
                </h2>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-600">
                  {p.excerpt}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 self-center text-sm font-medium text-primary group-hover:gap-3 transition-all">
                Read post <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
