"use client";

import { ArrowRight, Apple, Play } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PhoneMockup } from "@/components/ui/phone-mockup";
import { Logo } from "@/components/shared/logo";

export function Hero() {
  return (
    <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
      <div className="max-w-xl">
        <Logo size="lg" className="mb-6" />

        <h1 className="font-heading text-4xl font-bold leading-[1.05] tracking-tight text-ink text-balance md:text-6xl">
          Unifying
          <br />
          Social, Commerce, and
          <br />
          Child Safety in One Platform.
        </h1>

        <p className="mt-5 max-w-lg text-lg text-ink-muted text-pretty">
          Experience the future of social networking with integrated marketplace,
          content creation, and industry-leading parental controls.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/download" size="lg">
            Get the App
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href="#features" size="lg" variant="secondary">
            See how it works
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="https://apps.apple.com/in/app/stikbook/id6744709279"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download on the App Store"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-bg-soft"
          >
            <Apple className="h-5 w-5" />
            <span>
              <span className="block text-[10px] font-normal text-ink-muted">
                Download on the
              </span>
              <span className="block leading-tight">App Store</span>
            </span>
          </Link>
          <Link
            href="https://play.google.com/store/apps/details?id=com.stikbookinc.stikbookv2.prod"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get it on Google Play"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-medium text-ink transition-colors hover:bg-bg-soft"
          >
            <Play className="h-5 w-5" />
            <span>
              <span className="block text-[10px] font-normal text-ink-muted">
                Get it on
              </span>
              <span className="block leading-tight">Google Play</span>
            </span>
          </Link>
        </div>
      </div>

      <motion.div
        className="flex justify-center md:justify-end"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <PhoneMockup variant="personal" />
      </motion.div>
    </div>
  );
}
