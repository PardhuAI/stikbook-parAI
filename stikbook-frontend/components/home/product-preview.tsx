"use client";

import { SectionHeading } from "@/components/shared/section-heading";
import { Camera, MessageCircle, MapPin, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const FEATURES = [
  {
    icon: Camera,
    title: "Post in seconds",
    body: "Capture a short video, add a caption, and share. No editing suite required.",
    className: "md:col-span-2 md:row-span-1 bg-gradient-to-br from-surface to-bg-soft",
    visual: (
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-8 md:-right-4 top-1/2 -translate-y-1/2 w-56 rounded-2xl bg-bg-soft/80 backdrop-blur-xl border border-white/5 p-4 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="h-8 w-8 rounded-full bg-gold/20 flex shrink-0 items-center justify-center border border-gold/30">
            <div className="h-4 w-4 rounded-full bg-gold" />
          </div>
          <div className="h-2 w-24 rounded-full bg-white/10" />
        </div>
        <div className="space-y-2.5 mb-5">
          <div className="h-2 w-full rounded-full bg-white/5" />
          <div className="h-2 w-4/5 rounded-full bg-white/5" />
        </div>
        <div className="h-9 w-full rounded-xl bg-gold flex items-center justify-center shadow-lg shadow-gold/20">
           <span className="h-1.5 w-10 rounded-full bg-ink" />
        </div>
      </motion.div>
    ),
  },
  {
    icon: MapPin,
    title: "Discover what's nearby",
    body: "Your feed shows posts from your city, sorted by what's new and what's interesting.",
    className: "md:col-span-1 md:row-span-2 bg-gradient-to-b from-gold-soft/50 to-surface border-gold/20",
    visual: (
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex flex-col items-center justify-center opacity-70">
        <div className="absolute w-[200%] h-full top-0">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/5 rounded-full" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] border border-white/5 rounded-full" />
        </div>
        <motion.div className="relative mt-24 text-gold">
          <motion.div
            animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 bg-gold rounded-full"
          />
          <MapPin className="relative z-10 h-10 w-10 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" fill="currentColor" />
        </motion.div>
      </div>
    ),
  },
  {
    icon: MessageCircle,
    title: "Chat safely",
    body: "Direct messages from strangers are off by default. Talk to friends.",
    className: "md:col-span-1 md:row-span-1 bg-surface",
    visual: (
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-90">
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="ml-auto w-24 h-10 rounded-[1.2rem] rounded-tr-[0.3rem] bg-gold flex items-center px-3 shadow-lg shadow-gold/20"
        >
          <div className="h-1.5 w-12 rounded-full bg-ink/30" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-10 rounded-[1.2rem] rounded-tl-[0.3rem] bg-bg-soft border border-white/5 flex items-center px-3"
        >
          <div className="h-1.5 w-10 rounded-full bg-white/10" />
        </motion.div>
      </div>
    ),
  },
  {
    icon: Sparkles,
    title: "Earn StikCoins",
    body: "Get rewarded for being active. Spend them on real deals.",
    className: "md:col-span-1 md:row-span-1 bg-surface",
    visual: (
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="h-16 w-16 rounded-full bg-gradient-to-tr from-yellow-600 to-yellow-300 shadow-[0_0_30px_rgba(234,179,8,0.3)] flex items-center justify-center border-2 border-yellow-200/50"
        >
          <Sparkles className="h-7 w-7 text-yellow-900" fill="currentColor" />
        </motion.div>
        <motion.span
          animate={{ y: [0, -30], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
          className="absolute -top-2 text-sm font-bold text-gold drop-shadow-md"
        >
          +50
        </motion.span>
      </div>
    ),
  },
];

export function ProductPreview() {
  return (
    <div>
      <SectionHeading
        align="center"
        eyebrow="What you'll find inside"
        title="A feed that feels like your neighborhood."
        description="Stikbook is built around what's happening around you — not what's trending globally."
      />

      <div className="mt-16 max-w-5xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[500px]">
          {FEATURES.map((f) => (
            <motion.div
              key={f.title}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`relative overflow-hidden rounded-[2.5rem] border border-white/5 p-8 shadow-xl ${f.className}`}
            >
              {f.visual}
              <div className="relative z-10 flex flex-col h-full pointer-events-none">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-soft text-gold shadow-sm mb-6">
                  <f.icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <div className="mt-auto">
                  <h3 className="font-heading text-xl font-bold text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed max-w-[200px] md:max-w-[220px]">
                    {f.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

