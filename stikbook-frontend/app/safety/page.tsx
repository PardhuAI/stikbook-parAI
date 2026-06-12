import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Safety",
  description:
    "How Stikbook uses AI and human review to keep the platform safe, especially for younger users.",
  path: "/safety",
});

const PILLARS = [
  {
    title: "AI moderation on every post",
    body: "Every post, comment, and message is scanned by automated systems before it goes live. Content that breaks our rules is blocked, not just hidden.",
  },
  {
    title: "No DMs from strangers for under-18",
    body: "Younger accounts cannot receive direct messages from people they don't already follow. Direct messages from strangers are off by default for under-18 accounts.",
  },
  {
    title: "Human review, fast",
    body: "Reports go to a trained human team. Most are reviewed within a few hours. Confirmed violations lead to content removal, account restrictions, or bans.",
  },
  {
    title: "Parental controls",
    body: "Parents of under-18 accounts can approve every new follower, see account activity, and request changes to privacy settings.",
  },
  {
    title: "Younger users get a separate experience",
    body: "StikKids is a more restricted environment for younger users: no public discovery, no comments from strangers, and stricter content rules.",
  },
  {
    title: "Report anything, anytime",
    body: "Every post and profile has a Report button. If you see something that doesn't feel right, tell us. We're listening.",
  },
];

export default function SafetyPage() {
  return (
    <Container as="main" className="py-16">
      <SectionHeading
        as="h1"
        eyebrow="Safety"
        title="Safety is built in, not bolted on."
        description="Stikbook is designed for everyone, including younger users. Here's exactly how we keep the platform safe — and what to do if something feels off."
      />

      <div className="mx-auto mt-12 grid max-w-3xl gap-6 md:grid-cols-2">
        {PILLARS.map((p) => (
          <article
            key={p.title}
            className="rounded-md border border-border bg-surface p-6"
          >
            <h2 className="font-heading text-lg font-semibold text-ink">
              {p.title}
            </h2>
            <p className="mt-2 text-sm text-ink-muted">{p.body}</p>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-narrow rounded-md border border-border bg-bg-soft p-8 text-center">
        <h2 className="font-heading text-2xl font-semibold text-ink">
          See something wrong?
        </h2>
        <p className="mt-2 text-ink-muted">
          Use the Report button on any post, or email our safety team.
        </p>
        <Link
          href="mailto:safety@stikbook.com"
          className="mt-4 inline-flex h-11 items-center justify-center rounded-md bg-gold px-5 text-sm font-medium text-white hover:bg-gold/90"
        >
          Contact safety
        </Link>
      </div>
    </Container>
  );
}
