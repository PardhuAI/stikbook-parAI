"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { ArrowRight, Store, Megaphone, BadgePercent, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { FadeInStagger, FadeInStaggerItem } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";

const POINTS = [
  {
    icon: Store,
    title: "Set up a storefront in minutes",
    body: "Turn your profile into a shop. Upload products, manage orders, accept payments — all from your phone.",
  },
  {
    icon: Megaphone,
    title: "Reach your city, not the world",
    body: "Stikbook's feed is location-first. Your posts show up for the people most likely to walk through your door.",
  },
  {
    icon: BadgePercent,
    title: "No platform fees on sales",
    body: "We make money when you grow, not when you sell. Keep 100% of what you make.",
  },
];

const BUSINESSES = [
  {
    id: "bakery",
    src: "/assets/shop-1.png",
    name: "The Hearth Bakery",
    category: "Artisan Bread & Pastries",
    overlay: (
      <div className="absolute top-6 right-6 rounded-full bg-surface/90 backdrop-blur-md border border-border px-4 py-2 shadow-sm flex items-center gap-2">
        <Check className="h-4 w-4 text-gold" strokeWidth={4} />
        <span className="text-xs font-bold text-ink">Verified Local</span>
      </div>
    )
  },
  {
    id: "cafe",
    src: "/assets/shop-2.png",
    name: "The Daily Grind",
    category: "Specialty Coffee",
    overlay: (
      <div className="absolute bottom-28 right-6 rounded-2xl bg-gold text-ink px-4 py-3 shadow-xl">
        <p className="text-xs font-bold flex items-center gap-2"><BadgePercent className="h-4 w-4" /> Flash Sale</p>
        <p className="text-sm font-medium mt-1 whitespace-nowrap">20% off with StikCoins</p>
      </div>
    )
  },
  {
    id: "boutique",
    src: "/assets/shop-3.png",
    name: "The Velvet Thread",
    category: "Vintage & Curated Goods",
    overlay: null
  }
];

function BusinessStack() {
  const [items, setItems] = useState(BUSINESSES);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems((prev) => {
        const next = [...prev];
        const first = next.shift(); // take from front
        next.push(first!); // put at back
        return next;
      });
    }, 3500); // cycle every 3.5s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[600px] w-full max-w-[460px] mx-auto pt-24">
      {items.map((item, index) => {
        return (
          <motion.div
            key={item.id}
            initial={false}
            animate={{
              y: index * -40,
              scale: 1 - index * 0.05,
              zIndex: 30 - index,
              opacity: 1 - index * 0.2,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 25, mass: 0.8 }}
            className="absolute top-24 left-0 right-0 mx-auto w-[360px] h-[480px] rounded-[2.5rem] overflow-hidden shadow-2xl bg-surface origin-bottom ring-1 ring-inset ring-black/10"
          >
            <Image src={item.src} alt={item.name} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent pointer-events-none" />
            
            {item.overlay}

            <div className="absolute bottom-8 left-8 right-8">
               <p className="text-3xl font-heading font-bold text-white tracking-tight drop-shadow-md">{item.name}</p>
               <p className="text-base font-medium text-white/80 mt-1">{item.category}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function ForBusinesses() {
  return (
    <section
      id="for-businesses"
      className="border-t border-border bg-bg-soft py-20 md:py-32 overflow-hidden"
    >
      <Container>
        <div className="grid gap-16 lg:gap-24 lg:grid-cols-[1.1fr_1fr] md:items-center">
          
          <div className="md:order-2 relative z-10">
            <SectionHeading
              eyebrow="For local businesses"
              title="Made for the shop on your street."
              description="Restaurants, salons, bakeries, repair shops, boutiques — Stikbook gives local businesses the same tools the big players use."
            />

            <FadeInStagger className="mt-12 space-y-8">
              {POINTS.map((p) => (
                <FadeInStaggerItem key={p.title} className="flex items-start gap-5">
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-soft text-gold"
                  >
                    <p.icon className="h-6 w-6" strokeWidth={2.25} />
                  </span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-ink-muted">{p.body}</p>
                  </div>
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>

            {/* CTA Buttons are correctly placed below the text to follow UX reading flow */}
            <div className="mt-14 flex flex-col sm:flex-row items-center gap-6">
              <Button href="/download" size="lg" className="rounded-full px-8 py-6 text-base shadow-lg shadow-gold/20">
                Set up your business
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Link
                href={`mailto:info@stikbook.com`}
                className="text-sm font-semibold text-ink-muted underline-offset-4 hover:text-ink hover:underline"
              >
                Questions? Email us
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center md:order-1 mt-12 md:mt-0">
            <BusinessStack />
          </div>

        </div>
      </Container>
    </section>
  );
}
