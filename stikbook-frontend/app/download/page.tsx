import type { Metadata } from "next";
import { Apple, Play, QrCode } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Download Stikbook",
  description:
    "Get Stikbook on the App Store or Google Play. Free to download.",
  path: "/download",
});

const APP_STORE_URL =
  "https://apps.apple.com/in/app/stikbook/id6744709279";
const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.stikbookinc.stikbookv2.prod";

const FEATURES = [
  "Short videos and a feed built around your city",
  "Earn StikCoins for posting and engaging",
  "Discover deals from shops near you",
  "AI moderation on every post",
];

export default function DownloadPage() {
  return (
    <Container as="main" className="py-20 md:py-28">
      <SectionHeading
        as="h1"
        align="center"
        title="Get Stikbook"
        description="Free to download. Free to post. Built for creators, businesses, and families."
      />

      <div className="mx-auto mt-12 flex max-w-md flex-col items-center gap-4">
        <Link
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download on the App Store"
          className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-md bg-ink px-6 text-white transition-opacity hover:opacity-90"
        >
          <Apple className="h-7 w-7" />
          <span className="text-left">
            <span className="block text-[11px] font-normal opacity-80">
              Download on the
            </span>
            <span className="block text-lg font-semibold leading-tight">
              App Store
            </span>
          </span>
        </Link>

        <Link
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get it on Google Play"
          className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-md bg-ink px-6 text-white transition-opacity hover:opacity-90"
        >
          <Play className="h-7 w-7" />
          <span className="text-left">
            <span className="block text-[11px] font-normal opacity-80">
              Get it on
            </span>
            <span className="block text-lg font-semibold leading-tight">
              Google Play
            </span>
          </span>
        </Link>

        <div className="mt-8 flex w-full items-center gap-4 rounded-md border border-border bg-surface p-5">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gold-soft text-gold">
            <QrCode className="h-6 w-6" />
          </span>
          <div>
            <p className="font-heading text-sm font-semibold text-ink">
              Scan with your phone
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              Opens the right store for your device.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-md">
        <h2 className="font-heading text-base font-semibold text-ink">
          What you&apos;ll get
        </h2>
        <ul className="mt-4 space-y-3">
          {FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-ink">
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
              />
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 text-center">
        <p className="text-sm text-ink-muted">
          Trouble installing?{" "}
          <Link
            href="mailto:info@stikbook.com"
            className="text-ink underline-offset-4 hover:underline"
          >
            info@stikbook.com
          </Link>
        </p>
      </div>
    </Container>
  );
}
