import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { TEAM } from "@/lib/content/team";
import { SITE } from "@/lib/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Stikbook",
  description:
    "What Stikbook is, why it exists, and who's building it. A social platform unifying social media, e-commerce, and child safety.",
  path: "/about",
});

const PILLARS = [
  {
    title: "Local first",
    body: "Stikbook is built around what's happening around you — not a global feed of strangers.",
  },
  {
    title: "Creator economy, kept fair",
    body: "Creators keep what they earn. No platform fees on sales, no mysterious reach throttling.",
  },
  {
    title: "Safe by design",
    body: "AI moderation on every post, no DMs from strangers for younger users, and a human review team for reports.",
  },
];

const WHATS_NEXT = [
  {
    name: "StikKids",
    body: "A separate, more restricted experience for children aged 6-12, with age-appropriate content and customizable parental controls.",
  },
  {
    name: "StikShop",
    body: "A creator-powered marketplace where engagement becomes income — directly inside the Stikbook ecosystem.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Container as="section" className="pt-20 pb-12 md:pt-28 md:pb-16">
        <SectionHeading
          as="h1"
          eyebrow="About"
          title="The social app for your city."
          description={`Stikbook is a global team building a platform that feels like it actually belongs to the people who use it. We're incorporated in ${SITE.headquarters}.`}
        />
      </Container>

      <section className="border-y border-border bg-bg-soft py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-narrow">
            <h2 className="font-heading text-2xl font-semibold text-ink">
              The problem
            </h2>
            <p className="mt-4 text-ink-muted">
              Most social apps are built for global audiences. The people
              they surface aren&apos;t the people on your street. Local
              creators get buried. Local shops can&apos;t reach the customers
              who would actually visit. And young users get an experience
              that wasn&apos;t designed for them.
            </p>
            <h2 className="mt-12 font-heading text-2xl font-semibold text-ink">
              What we&apos;re building instead
            </h2>
            <p className="mt-4 text-ink-muted">
              A feed that&apos;s about your city. Tools that put local
              businesses on the same level as the big chains. Safety
              systems that are explained, not just claimed. And a product
              that respects your time and attention.
            </p>
          </div>
        </Container>
      </section>

      <Container as="section" className="py-20 md:py-28">
        <SectionHeading
          eyebrow="Our approach"
          title="Three things we won't compromise on."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          {PILLARS.map((p) => (
            <article
              key={p.title}
              className="rounded-md border border-border bg-surface p-6"
            >
              <h3 className="font-heading text-lg font-semibold text-ink">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{p.body}</p>
            </article>
          ))}
        </div>
      </Container>

      <section className="border-t border-border bg-bg-soft py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Team"
            title="Who's building this."
          />
          <ul className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2 md:grid-cols-3">
            {TEAM.map((m) => (
              <li
                key={m.name}
                className="rounded-md border border-border bg-surface p-6 text-center"
              >
                <div
                  aria-hidden="true"
                  className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold-soft font-heading text-lg font-semibold text-gold"
                >
                  {m.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-ink">
                  {m.name}
                </h3>
                <p className="mt-0.5 text-sm text-ink-muted">{m.role}</p>
                {m.linkedin && (
                  <Link
                    href={m.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-xs text-gold underline-offset-4 hover:underline"
                  >
                    LinkedIn
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container
        as="section"
        id="whats-next"
        className="py-20 md:py-28 scroll-mt-20"
      >
        <SectionHeading
          eyebrow="What's next"
          title="Two more things we're working on."
          description="We're not in a rush to ship these. We'd rather get the core right first."
        />
        <div className="mx-auto mt-12 grid max-w-3xl gap-6 md:grid-cols-2">
          {WHATS_NEXT.map((item) => (
            <article
              key={item.name}
              className="rounded-md border border-border bg-surface p-6"
            >
              <h3 className="font-heading text-lg font-semibold text-ink">
                {item.name}
              </h3>
              <p className="mt-2 text-sm text-ink-muted">{item.body}</p>
              <p className="mt-4 text-xs text-ink-muted">
                Status: in development
              </p>
            </article>
          ))}
        </div>
      </Container>

      <section
        id="contact"
        className="border-t border-border bg-bg-soft py-20 md:py-28 scroll-mt-20"
      >
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Get in touch
            </h2>
            <p className="mt-4 text-ink-muted">
              Press, partnerships, support, or just questions. Email or call us.
            </p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <ContactCard
                icon={Mail}
                label="General & Support"
                value={SITE.email}
                href={`mailto:${SITE.email}`}
              />
              <ContactCard
                icon={Phone}
                label="Phone"
                value={SITE.phone}
                href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`}
              />
              <ContactCard
                icon={Mail}
                label="Safety reports"
                value={SITE.safetyEmail}
                href={`mailto:${SITE.safetyEmail}`}
              />
              <ContactCard
                icon={Mail}
                label="Press & legal"
                value={SITE.legalEmail}
                href={`mailto:${SITE.legalEmail}`}
              />
            </div>
            <p className="mt-10 text-sm text-ink-muted">{SITE.tagline}.</p>
          </div>
        </Container>
      </section>
    </>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-md border border-border bg-surface p-4 text-left transition-colors hover:border-gold"
    >
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-gold-soft text-gold">
        <Icon className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-ink-muted">{label}</p>
        <p className="truncate text-sm font-medium text-ink">{value}</p>
      </div>
      <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-gold" />
    </Link>
  );
}
