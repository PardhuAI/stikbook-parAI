"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, TrendingUp, Users, Globe, Play, Sparkles } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeInStagger, FadeInStaggerItem } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";

const BENEFITS = [
  { icon: TrendingUp, text: "Get discovered by people in your city" },
  { icon: Users, text: "Build a following without a million followers" },
  { icon: Globe, text: "Reach the right neighborhood, not the whole world" },
];

const CREATORS_DATA = [
  {
    id: "artist",
    src: "/assets/creator-2.png",
    alt: "Local artist creator",
    overlay: (
      <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-surface/80 backdrop-blur-md border border-border/50 p-2 shadow-sm min-w-max">
        <p className="text-[10px] font-bold text-ink flex items-center gap-1.5 whitespace-nowrap">
          <span className="flex h-4 w-4 rounded-full bg-gold items-center justify-center text-ink shrink-0"><Sparkles className="h-2.5 w-2.5" /></span>
          +2.4k Local Fans
        </p>
      </div>
    )
  },
  {
    id: "dj",
    src: "/assets/creator-1.png",
    alt: "Local musician creator",
    overlay: (
      <>
        <div className="absolute top-4 right-4 rounded-full bg-ink/30 backdrop-blur-md border border-white/20 px-3 py-1.5 flex items-center gap-2">
           <div className="w-1.5 h-1.5 shrink-0 rounded-full bg-red-500 animate-pulse" />
           <span className="text-[10px] font-medium text-white">Live</span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2.5">
          <button className="h-8 w-8 shrink-0 rounded-full bg-gold flex items-center justify-center text-ink shadow-lg">
             <Play className="h-3 w-3 ml-0.5" fill="currentColor" />
          </button>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white leading-tight truncate">Vinyl Beats</p>
            <p className="text-[8px] text-white/80 truncate">Trending in your city</p>
          </div>
        </div>
      </>
    )
  },
  {
    id: "fitness",
    src: "/assets/creator-3.png",
    alt: "Local fitness coach creator",
    overlay: <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-inherit pointer-events-none" />
  }
];

// Define the 3 slot positions and sizes on the screen
const SLOTS = [
  "top-0 left-0 w-48 h-64 rounded-3xl z-10",
  "top-20 right-0 w-60 h-80 rounded-[2.5rem] z-20",
  "bottom-0 left-8 w-40 h-40 rounded-[2rem] z-30"
];

function CreatorCluster() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Array of creator items, we will rotate this array to shift them between slots
  const [items, setItems] = useState(CREATORS_DATA);

  useEffect(() => {
    // Exchange positions every 4 seconds
    const interval = setInterval(() => {
      setItems((prev) => {
        const next = [...prev];
        const last = next.pop();
        next.unshift(last!);
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <motion.div style={{ y: yParallax }} ref={containerRef} className="relative h-[500px] w-full max-w-[500px] mx-auto md:mr-0 md:ml-auto">
      {/* Background glowing blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold/20 blur-[100px] rounded-full" />

      {items.map((item, index) => (
        <motion.div
          key={item.id}
          layout
          initial={false}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 25,
            mass: 0.8
          }}
          className={`absolute overflow-hidden border-4 border-surface shadow-2xl ${SLOTS[index]}`}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            className="object-cover"
          />
          <motion.div layout="position" className="absolute inset-0 pointer-events-none">
            {item.overlay}
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
}

export function ForCreators() {
  return (
    <section id="for-creators" className="py-20 md:py-32 overflow-hidden">
      <Container>
        <div className="grid gap-16 md:grid-cols-2 md:items-center">
          <div className="relative z-10">
            <SectionHeading
              eyebrow="For creators"
              title={
                <>
                  Start unknown. <br />
                  <span className="text-gold">Get discovered.</span>
                </>
              }
              description="Stikbook is built for creators who don't have a million followers yet. Your city is your community."
            />
            <FadeInStagger className="mt-10 space-y-5">
              {BENEFITS.map((b) => (
                <FadeInStaggerItem key={b.text} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-gold shadow-sm"
                  >
                    <b.icon className="h-5 w-5" />
                  </span>
                  <span className="text-ink font-medium leading-relaxed pt-1.5 text-lg">
                    {b.text}
                  </span>
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Button href="/download" size="lg" className="rounded-full px-8 shadow-lg shadow-gold/20">
                Start creating
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                href="/safety"
                className="text-sm font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline"
              >
                How we keep you safe →
              </Link>
            </div>
          </div>

          <CreatorCluster />
        </div>
      </Container>
    </section>
  );
}

