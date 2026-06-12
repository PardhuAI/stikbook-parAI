import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Briefcase, Clock } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { buildMetadata } from "@/lib/seo";
import { JOBS } from "@/lib/content/jobs";
import { JsonLd, jobPostingsListJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Careers",
  description:
    "Join the Stikbook team. Real roles, real comp, no fluff.",
  path: "/careers",
});

const VALUES = [
  {
    title: "Ship the thing",
    body: "We prefer a working version over a perfect spec. Most decisions get reversed in production, not in a doc.",
  },
  {
    title: "Own the outcome",
    body: "Everyone on the team has a clear area of ownership. If it broke, you fix it — or you get the people who can.",
  },
  {
    title: "Be honest, especially about safety",
    body: "Stikbook is used by younger users. We don't fudge safety trade-offs to ship faster. If something is risky, we say so.",
  },
  {
    title: "Respect the user's time",
    body: "No dark patterns. No infinite feeds designed to keep people scrolling past midnight. If a feature is purely for engagement, we cut it.",
  },
  {
    title: "Decide, then commit",
    body: "Disagreement is welcome. Once a call is made, we move. No relitigating last week's decision.",
  },
  {
    title: "Keep it small",
    body: "We hire slowly. We'd rather have 10 people doing meaningful work than 30 people in meetings.",
  },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd id="ld-jobs" data={jobPostingsListJsonLd(JOBS)} />

      <Container as="section" className="pt-20 pb-16 md:pt-28 md:pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Careers"
          title="Build the social layer for the world's cities."
          description="We're a small team. We hire for potential and judgment, not pedigree."
        />

        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" /> Hyderabad or Remote
          </span>
          <span aria-hidden="true">·</span>
          <span>Remote-first</span>
          <span aria-hidden="true">·</span>
          <span>Internships available</span>
        </div>
      </Container>

      <section className="border-y border-border bg-bg-soft py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="Six things that are actually true about working here."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {VALUES.map((v) => (
              <article
                key={v.title}
                className="rounded-md border border-border bg-surface p-6"
              >
                <h3 className="font-heading text-base font-semibold text-ink">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{v.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Container as="section" className="py-20 md:py-28">
        <SectionHeading
          eyebrow="Open roles"
          title="What we're hiring for right now."
          description="Don't see your role? Email careers@stikbook.com with a short note on what you'd want to do here."
        />

        <ul className="mx-auto mt-12 grid max-w-3xl gap-4">
          {JOBS.map((job) => (
            <li
              key={job.id}
              className="rounded-md border border-border bg-surface p-6 transition-colors hover:border-gold"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{job.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" /> {job.team}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" /> {job.type}
                    </span>
                  </div>
                </div>
                <div className="text-left md:text-right">
                  <p className="text-xs text-ink-muted">Compensation</p>
                  <p className="font-heading text-base font-semibold text-ink">
                    {job.compRange}
                  </p>
                  <Link
                    href={job.applyHref}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-gold underline-offset-4 hover:underline"
                  >
                    Apply
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      <section className="border-t border-border bg-bg-soft py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-semibold text-ink md:text-3xl">
              Don&apos;t see your role?
            </h2>
            <p className="mt-3 text-ink-muted">
              We hire for what people can become, not just what they&apos;ve
              done. Send us a short note — a paragraph is fine — and we&apos;ll
              figure out where you fit.
            </p>
            <Link
              href="mailto:careers@stikbook.com?subject=General application"
              className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 text-sm font-medium text-white hover:bg-gold/90"
            >
              Email careers@stikbook.com
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
