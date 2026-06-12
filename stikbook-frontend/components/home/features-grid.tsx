"use client";

import { ShoppingBag, Sparkles, ShieldCheck, Coins, ChevronRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    id: "marketplace",
    icon: ShoppingBag,
    title: "Integrated Marketplace",
    tagline: "Shop from local creators and businesses without ever leaving the app.",
    subsystem: "Smart Commerce Engine",
    bullets: [
      "Hyper-Local Discovery: Our 50B+ parameter model finds exactly what you want with 94% accuracy.",
      "Fair Pricing: Smart algorithms help ensure you always get the best deal from local sellers.",
      "Verified Trust: Buy and sell safely in a community where 120+ trust attributes are verified.",
    ],
  },
  {
    id: "content",
    icon: Sparkles,
    title: "Content Creation Tools",
    tagline: "Everything you need to create stunning posts, built right in.",
    subsystem: "Magic Creator Studio",
    bullets: [
      "Smart Templates: Instantly match your content to the perfect trending sound and layout.",
      "Auto-Enhance: Beautiful lighting and color grading applied automatically as you shoot.",
      "Reach Optimizer: Smart distribution helps your posts reach your city, boosting your audience by 3x.",
    ],
  },
  {
    id: "parental",
    icon: ShieldCheck,
    title: "Parental Control",
    tagline: "The peace of mind that parents need, built directly into the foundation.",
    subsystem: "Invisible Shield",
    bullets: [
      "Proactive Protection: Harmful content is caught and removed before it ever reaches the feed.",
      "Smart Monitoring: Behavior analysis detects anomalies with 98% accuracy to keep kids safe.",
      "Digital Wellbeing: Tools to ensure healthy screen time and positive online habits.",
    ],
  },
  {
    id: "rewards",
    icon: Coins,
    title: "StikCoins Rewards",
    tagline: "Get rewarded just for being an active, positive part of the community.",
    subsystem: "Community Perks",
    bullets: [
      "Earn as you Engage: Our engagement engine boosts your rewards and increases retention by 40%.",
      "Real-World Value: Spend your coins on exclusive deals and products right in your city.",
      "Fair Play: Advanced security stops bots and fake accounts with 99.9% accuracy.",
    ],
  },
] as const;

export function FeaturesGrid() {
  const [activeTabId, setActiveTabId] = useState<string>(PILLARS[0].id);

  // For Mobile Layout
  const mobileContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: mobileContainerRef,
    offset: ["start start", "end end"],
  });

  // For Desktop Layout
  const desktopCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Observe which Desktop card is in view to update the active tab
  useEffect(() => {
    // Only run on desktop where tabs are visible
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    if (window.innerWidth < 1024) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        
        if (visible.length > 0) {
          const id = visible[0].target.getAttribute("data-id");
          if (id && id !== activeTabId) {
            setActiveTabId(id);
          }
        }
      },
      {
        rootMargin: "-20% 0px -40% 0px", // Trigger when card enters the upper middle area
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    desktopCardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [activeTabId]);

  const handleTabClick = (id: string, index: number) => {
    setActiveTabId(id);
    desktopCardRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section id="features" className="py-20 md:py-32">
      <Container>
        {/* MOBILE LAYOUT: Scrolling Stacking Cards */}
        <div className="block lg:hidden">
          <div className="sticky top-16 sm:top-20 z-20 bg-bg pt-4 pb-6 -mx-6 px-6">
            <SectionHeading
              eyebrow="Powerful Features"
              title="Four engines, one platform."
              description="Every part of Stikbook is built on a dedicated AI system designed for one job — and they all work together seamlessly."
              align="center"
            />
          </div>

          <div ref={mobileContainerRef} className="mt-8 flex flex-col gap-6 sm:gap-8 relative pb-12">
            {PILLARS.map((p, i) => {
              const targetScale = 1 - (PILLARS.length - i) * 0.05;

              return (
                <div 
                  key={p.id}
                  className="sticky w-full"
                  style={{ top: `calc(max(32vh, 260px) + ${i * 16}px)` }}
                >
                  <MobileCard
                    i={i}
                    {...p}
                    progress={scrollYProgress}
                    range={[i * 0.25, 1]}
                    targetScale={targetScale}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* DESKTOP LAYOUT: Scrolling Cards with Left Tabs (No Stacking) */}
        <div className="hidden lg:grid gap-16 lg:grid-cols-[1fr_1.5fr] lg:items-start max-w-7xl mx-auto">
          {/* Left Column: Sticky Headings & Tab Buttons */}
          <div className="sticky top-32 self-start flex flex-col">
            <SectionHeading
              eyebrow="Powerful Features"
              title="Four engines, one platform."
              description="Every part of Stikbook is built on a dedicated AI system designed for one job — and they all work together seamlessly."
              align="left"
            />

            <div className="mt-8 flex flex-col gap-3">
              {PILLARS.map((p, index) => {
                const isActive = p.id === activeTabId;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleTabClick(p.id, index)}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-300 relative overflow-hidden group border",
                      isActive
                        ? "bg-surface shadow-md border-border"
                        : "hover:bg-surface/50 border-transparent"
                    )}
                  >
                    {/* Active background highlight */}
                    {isActive && (
                      <motion.div
                        layoutId="active-tab-highlight"
                        className="absolute inset-0 bg-surface rounded-2xl"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    
                    <span
                      className={cn(
                        "relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                        isActive
                          ? "bg-gold text-ink shadow-sm"
                          : "bg-surface border border-border text-ink-muted group-hover:text-ink group-hover:border-ink/20"
                      )}
                    >
                      <p.icon className="h-5 w-5" />
                    </span>
                    
                    <div className="relative z-10 flex-1">
                      <h3 className={cn("font-heading text-lg font-bold transition-colors", isActive ? "text-ink" : "text-ink-muted group-hover:text-ink")}>
                        {p.title}
                      </h3>
                    </div>

                    <ChevronRight 
                      className={cn(
                        "relative z-10 h-5 w-5 shrink-0 transition-all duration-300", 
                        isActive ? "text-ink opacity-100 translate-x-0" : "text-ink-muted opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:-translate-x-2"
                      )} 
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Normal Scrolling Cards */}
          <div className="flex flex-col gap-12 relative pb-[10vh]">
            {PILLARS.map((p, i) => (
              <div 
                key={p.id}
                data-id={p.id}
                ref={(el) => { desktopCardRefs.current[i] = el; }}
                className="w-full flex items-center justify-center"
              >
                <DesktopCard {...p} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function DesktopCard({ title, tagline, subsystem, bullets, icon: Icon }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative flex flex-col w-full min-h-[500px] p-12 rounded-[2.5rem] bg-surface border border-border shadow-2xl overflow-hidden"
    >
      {/* Background decorative glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex flex-col h-full relative z-10 gap-8">
        {/* Desktop Card Header */}
        <div className="flex flex-col justify-start">
          <div className="mb-4 flex items-center gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold text-ink shadow-lg">
              <Icon className="h-5 w-5" />
            </span>
            <h4 className="font-heading text-sm font-bold uppercase tracking-widest text-gold">
              {subsystem}
            </h4>
          </div>
          <h3 className="font-heading text-3xl md:text-4xl font-bold text-ink mb-2">
            {title}
          </h3>
          <p className="text-xl text-ink-muted text-pretty">
            {tagline}
          </p>
        </div>

        {/* Desktop Card Bullets */}
        <div className="flex flex-col justify-end gap-4 mt-auto">
          {bullets.map((b: string) => {
            const splitIndex = b.indexOf(":");
            const hasPrefix = splitIndex !== -1;
            const prefix = hasPrefix ? b.substring(0, splitIndex + 1) : "";
            const rest = hasPrefix ? b.substring(splitIndex + 1) : b;

            return (
              <div
                key={b}
                className="flex items-start gap-4 p-4 rounded-2xl bg-bg-soft/50 border border-white/5"
              >
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold">
                  <CheckIcon />
                </span>
                <p className="text-[15px] text-ink/90 leading-relaxed">
                  {hasPrefix ? (
                    <>
                      <strong className="text-ink font-bold">{prefix}</strong>
                      {rest}
                    </>
                  ) : (
                    b
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function MobileCard({ 
  i, title, tagline, subsystem, bullets, icon: Icon, progress, range, targetScale 
}: any) {
  // Scale down the card when scrolling past it
  const scale = useTransform(progress, range, [1, targetScale]);
  
  return (
    <motion.div 
      style={{ scale }}
      className="relative flex flex-col w-full h-auto min-h-[500px] p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] bg-surface border border-border shadow-2xl overflow-hidden origin-top"
    >
      {/* Background decorative glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex flex-col h-full relative z-10 gap-6 sm:gap-8">
        <div className="flex flex-col justify-start">
          <div className="mb-4 flex items-center gap-3 sm:gap-4">
            <span className="inline-flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-gold text-ink shadow-lg">
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <h4 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-widest text-gold">
              {subsystem}
            </h4>
          </div>
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-ink mb-2">
            {title}
          </h3>
          <p className="text-base sm:text-lg text-ink-muted text-pretty">
            {tagline}
          </p>
        </div>

        <div className="flex flex-col justify-end gap-2 sm:gap-3 mt-auto">
          {bullets.map((b: string) => {
            const splitIndex = b.indexOf(":");
            const hasPrefix = splitIndex !== -1;
            const prefix = hasPrefix ? b.substring(0, splitIndex + 1) : "";
            const rest = hasPrefix ? b.substring(splitIndex + 1) : b;

            return (
              <div
                key={b}
                className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-bg-soft/60 border border-white/5 backdrop-blur-sm"
              >
                <span className="mt-1 flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold">
                  <CheckIcon />
                </span>
                <p className="text-sm text-ink/90 leading-relaxed">
                  {hasPrefix ? (
                    <>
                      <strong className="text-ink font-bold">{prefix}</strong>
                      {rest}
                    </>
                  ) : (
                    b
                  )}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

function CheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
