import Link from "next/link";
import { Shield, Eye, Clock, Users } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { SITE } from "@/lib/content/site";

const PILLARS = [
  {
    icon: Shield,
    title: "AI moderation on every post",
    body: "Every post is scanned by automated systems before it goes live. If it breaks our rules, it doesn't get posted.",
  },
  {
    icon: Eye,
    title: "No DMs from strangers for under-18",
    body: "Younger accounts can't be messaged by people they don't already follow. Strangers are off by default.",
  },
  {
    icon: Clock,
    title: "Human review, fast",
    body: "Reports go to a trained team. Most are reviewed within a few hours.",
  },
  {
    icon: Users,
    title: "Parental dashboard",
    body: "Set content filters, screen time limits, and monitor activity. Real-time notifications keep you informed.",
  },
];

export function Safety() {
  return (
    <section className="border-t border-border bg-bg-soft py-20 md:py-32 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-teal/5 blur-[120px] rounded-[100%] pointer-events-none" />

      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <SectionHeading
            align="center"
            eyebrow="Safety First"
            title="Safe by design. Not as an afterthought."
            description="Safety is the foundation, not a feature. Here's exactly how Stikbook protects users, especially younger ones."
          />
        </div>

        {/* Lightweight 2x2 Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <article
              key={p.title}
              className="group relative flex flex-col items-center text-center rounded-[2rem] border border-white/5 bg-surface/40 p-8 hover:bg-surface hover:shadow-xl transition-all duration-300"
            >
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/10 text-teal group-hover:scale-110 group-hover:bg-teal group-hover:text-ink transition-all duration-300 shadow-sm border border-teal/20">
                <p.icon className="h-7 w-7" strokeWidth={2} />
              </div>
              <h3 className="font-heading text-lg font-bold text-ink mb-3">
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">
                {p.body}
              </p>
            </article>
          ))}
        </div>

        {/* Age Rating Band */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
          <span className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink">
            iOS 13+
          </span>
          <span className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink">
            Android 12+
          </span>
          <span className="rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink">
            StikKids 6-12
          </span>
        </div>

        {/* Footer Actions */}
        <div className="mt-10 text-center space-y-4">
          <Link
            href="/safety"
            className="inline-flex items-center text-sm font-bold text-teal hover:text-teal/80 transition-colors"
          >
            Read the full safety policy
            <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <div className="text-xs font-medium text-ink-muted">
            Questions about safety? Email{" "}
            <Link
              href={`mailto:${SITE.safetyEmail}`}
              className="text-ink hover:text-teal transition-colors underline underline-offset-4"
            >
              {SITE.safetyEmail}
            </Link>
            .
          </div>
        </div>
      </Container>
    </section>
  );
}
