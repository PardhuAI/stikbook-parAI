import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { buildMetadata } from "@/lib/seo";
import { LEGAL_LAST_UPDATED } from "@/lib/content/legal";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Stikbook collects, uses, and protects your personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Container as="main" className="py-16">
      <article className="prose-stikbook mx-auto max-w-narrow">
        <p className="text-sm text-ink-muted">
          Last updated: {LEGAL_LAST_UPDATED}
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight text-ink">
          Privacy Policy
        </h1>
        <p className="mt-4 text-ink-muted">
          This is a template Privacy Policy for Stikbook. It is provided as a
          starting point and must be reviewed by a qualified lawyer before
          being treated as a final, legally binding document.
        </p>

        <Section title="1. Who we are">
          <p>
            Stikbook is operated by Stikbook Inc. You can reach us at{" "}
            <Link
              href="mailto:legal@stikbook.com"
              className="text-gold underline-offset-4 hover:underline"
            >
              legal@stikbook.com
            </Link>
            .
          </p>
        </Section>

        <Section title="2. Information we collect">
          <ul>
            <li>Account information: name, email, phone number, date of birth.</li>
            <li>
              Profile content: photos, videos, captions, comments, and other
              content you upload.
            </li>
            <li>
              Usage data: how you interact with the app, including which
              creators, posts, and businesses you engage with.
            </li>
            <li>Device data: device type, OS version, IP address, and locale.</li>
          </ul>
        </Section>

        <Section title="3. How we use information">
          <ul>
            <li>To operate, maintain, and improve the Stikbook service.</li>
            <li>To personalize your feed and recommendations.</li>
            <li>
              To run AI-based content moderation that keeps the platform
              safe.
            </li>
            <li>To respond to your requests and support inquiries.</li>
            <li>
              To comply with applicable laws and enforce our Terms of Use.
            </li>
          </ul>
        </Section>

        <Section title="4. AI moderation and safety">
          <p>
            Every post, comment, and message is scanned by automated systems
            before it becomes visible. Content that matches our safety rules is
            blocked. Reports are escalated to a trained human review team.
          </p>
        </Section>

        <Section title="5. Sharing and disclosure">
          <p>
            We do not sell your personal information. We share data only with
            service providers that help us run Stikbook (hosting, analytics,
            email) and when required by law.
          </p>
          <p>
            We do not sell your personal information. We share data only with
            service providers that help us run Stikbook (hosting, analytics,
            email) and when required by law.
          </p>
        </Section>

        <Section title="6. Your rights">
          <p>
            You can access, correct, or delete your data at any time from
            Settings in the app, or by emailing{" "}
            <Link
              href="mailto:legal@stikbook.com"
              className="text-gold underline-offset-4 hover:underline"
            >
              legal@stikbook.com
            </Link>
            . We respond to verified requests within 30 days.
          </p>
        </Section>

        <Section title="7. Children">
          <p>
            Stikbook is not intended for children under 13. We offer a
            separate, more restricted experience (StikKids) for younger users
            with additional safety controls. Parents can request data deletion
            for a child&apos;s account at any time.
          </p>
        </Section>

        <Section title="8. Changes to this policy">
          <p>
            We may update this policy. We&apos;ll notify you of material changes
            through the app and by updating the date at the top of this page.
          </p>
        </Section>
      </article>
    </Container>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="font-heading text-2xl font-semibold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-ink-muted [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
        {children}
      </div>
    </section>
  );
}
