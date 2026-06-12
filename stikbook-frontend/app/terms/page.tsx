import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { buildMetadata } from "@/lib/seo";
import { LEGAL_LAST_UPDATED } from "@/lib/content/legal";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "The rules and conditions for using Stikbook.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container as="main" className="py-16">
      <article className="mx-auto max-w-narrow">
        <p className="text-sm text-ink-muted">
          Last updated: {LEGAL_LAST_UPDATED}
        </p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight text-ink">
          Terms of Use
        </h1>
        <p className="mt-4 text-ink-muted">
          This is a template Terms of Use for Stikbook. It must be reviewed
          by a qualified lawyer before being treated as a final document.
        </p>

        <Section title="1. Acceptance">
          <p>
            By creating an account or using Stikbook, you agree to these
            Terms. If you do not agree, do not use the service.
          </p>
        </Section>

        <Section title="2. Your account">
          <ul>
            <li>You must be at least 13 years old to use Stikbook.</li>
            <li>
              Users aged 13–17 need verifiable parental consent in regions
              where it is required.
            </li>
            <li>Keep your password secure. You are responsible for activity on your account.</li>
            <li>Provide accurate information when registering.</li>
          </ul>
        </Section>

        <Section title="3. What you can and can't do">
          <p>You may not use Stikbook to:</p>
          <ul>
            <li>Harass, threaten, or harm another person.</li>
            <li>Share content that is illegal, exploitative, or non-consensual.</li>
            <li>Impersonate someone else or misrepresent your identity.</li>
            <li>Scrape, crawl, or automate access to the service.</li>
            <li>Interfere with safety systems or moderation tooling.</li>
          </ul>
        </Section>

        <Section title="4. Your content">
          <p>
            You own the content you post. You grant Stikbook a limited license
            to display, distribute, and recommend that content on the service.
            You can revoke this license by deleting the content.
          </p>
        </Section>

        <Section title="5. StikCoins and StikDeals">
          <p>
            StikCoins are an in-app reward. They have no cash value and are
            non-transferable. StikDeals are offers from third-party businesses
            and are subject to the business&apos;s own terms.
          </p>
        </Section>

        <Section title="6. Termination">
          <p>
            We may suspend or terminate accounts that violate these Terms or
            our Safety rules. You can delete your account at any time from
            Settings.
          </p>
        </Section>

        <Section title="7. Disclaimers">
          <p>
            Stikbook is provided &ldquo;as is.&rdquo; To the maximum extent permitted by
            law, we disclaim warranties of merchantability, fitness for
            purpose, and non-infringement.
          </p>
        </Section>

        <Section title="8. Contact">
          <p>
            Questions about these Terms:{" "}
            <Link
              href="mailto:legal@stikbook.com"
              className="text-gold underline-offset-4 hover:underline"
            >
              legal@stikbook.com
            </Link>
            .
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
