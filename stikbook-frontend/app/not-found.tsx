import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";

export const metadata: Metadata = {
  title: "Page not found · Stikbook",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container as="main" className="grid min-h-[60vh] place-items-center py-24">
      <div className="text-center">
        <Logo variant="mark" size="lg" className="mx-auto" />
        <p className="mt-8 font-heading text-6xl font-bold text-gold">404</p>
        <h1 className="mt-4 font-heading text-3xl font-semibold text-ink">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 max-w-md text-ink-muted">
          The link may be old, or the page may have moved. Try the homepage
          or jump straight to the download.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/" variant="secondary">
            Go home
          </Button>
          <Button href="/download">Get the App</Button>
        </div>
      </div>
    </Container>
  );
}
