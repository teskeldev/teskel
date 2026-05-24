import { Container, Section } from "@/components/Section";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Mail, Globe2, MapPin, Phone } from "lucide-react";

export const metadata = {
  title: "Contact",
  description:
    "Talk to Teskel about enterprise pilots, security reviews, custom policy packs, and dedicated tenancy.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pink-canvas border-b border-black/5">
        <Container className="py-16">
          <Badge variant="dark">Contact</Badge>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            Tell us about your AI program.
          </h1>
          <p className="mt-3 max-w-2xl text-balance text-lg text-ink-600">
            Whether you want a security review, an enterprise pilot, or a
            custom policy pack for your industry — we'll get back within one
            business day.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <form
            className="rounded-2xl border border-black/5 bg-white p-6 shadow-soft sm:p-8"
            method="post"
            action="/contact"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" id="firstName" autoComplete="given-name" />
              <Field label="Last name" id="lastName" autoComplete="family-name" />
              <Field
                label="Work email"
                id="email"
                type="email"
                autoComplete="email"
                className="sm:col-span-2"
              />
              <Field label="Company" id="company" className="sm:col-span-2" />
              <Field label="Role / title" id="role" className="sm:col-span-2" />
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-ink-700">
                  Tell us what you're working on
                </label>
                <textarea
                  rows={5}
                  className="mt-2 w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-[15px] outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="What you're building, your top risks, and what you'd like to see in a demo."
                />
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-ink-500">
                By submitting this form you agree to our privacy policy.
              </p>
              <Button variant="primary" size="lg" type="submit">
                Send message
              </Button>
            </div>
          </form>

          <aside className="space-y-3">
            <InfoCard
              icon={<Mail className="h-4 w-4" />}
              title="Email"
              value="hello@teskel.dev"
              href="mailto:hello@teskel.dev"
            />
            <InfoCard
              icon={<Phone className="h-4 w-4" />}
              title="Enterprise sales"
              value="sales@teskel.dev"
              href="mailto:sales@teskel.dev"
            />
            <InfoCard
              icon={<Globe2 className="h-4 w-4" />}
              title="Press & partnerships"
              value="press@teskel.dev"
              href="mailto:press@teskel.dev"
            />
            <InfoCard
              icon={<MapPin className="h-4 w-4" />}
              title="HQ"
              value="Jakarta, Indonesia · Singapore"
            />
          </aside>
        </div>
      </Section>
    </>
  );
}

function Field({
  label,
  id,
  type = "text",
  autoComplete,
  className,
}: {
  label: string;
  id: string;
  type?: string;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium text-ink-700">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-xl border border-ink-200 bg-white px-3.5 py-2.5 text-[15px] outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function InfoCard({
  icon,
  title,
  value,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-soft transition hover:shadow-ring">
      <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-ink-900 text-white">
        {icon}
      </div>
      <div className="mt-3 text-xs uppercase tracking-wider text-ink-500">
        {title}
      </div>
      <div className="mt-1 text-base font-medium text-ink-900">{value}</div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
