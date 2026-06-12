import { Home, Search, Plus, Heart, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "personal" | "business";

type PhoneMockupProps = {
  variant?: Variant;
  className?: string;
};

const POSTS: Record<Variant, { name: string; caption: string; tag: string; gradient: string }[]> = {
  personal: [
    {
      name: "Priya from Brooklyn",
      caption: "Sunrise at the bridge. The city before it wakes up.",
      tag: "New York",
      gradient: "from-blue-200 via-indigo-200 to-purple-200 dark:from-blue-900/60 dark:via-indigo-900/60 dark:to-purple-900/60",
    },
    {
      name: "Rohan in Toronto",
      caption: "Best bagels in the city — change my mind.",
      tag: "Toronto",
      gradient: "from-emerald-200 via-teal-200 to-cyan-200 dark:from-emerald-900/60 dark:via-teal-900/40 dark:to-cyan-900/40",
    },
  ],
  business: [
    {
      name: "Kumar Sweets",
      caption: "Festive box — 20% off with StikCoins this week.",
      tag: "Local Deal",
      gradient: "from-rose-200 via-pink-200 to-orange-200 dark:from-rose-900/60 dark:via-pink-900/40 dark:to-orange-900/40",
    },
    {
      name: "Cycle Repair Co.",
      caption: "Free tune-up with every new tube. Walk-ins welcome.",
      tag: "Local Deal",
      gradient: "from-teal-200 via-emerald-200 to-lime-200 dark:from-teal-900/60 dark:via-emerald-900/40 dark:to-lime-900/40",
    },
  ],
};

export function PhoneMockup({ variant = "personal", className }: PhoneMockupProps) {
  const posts = POSTS[variant];

  return (
    <div
      className={cn(
        "relative aspect-[9/19] w-full max-w-[320px] rounded-[2.5rem] border-[6px] border-border bg-surface p-1 shadow-2xl overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      {/* Dynamic Island */}
      <div className="absolute left-1/2 top-3 z-20 h-7 w-28 -translate-x-1/2 rounded-full bg-ink shadow-sm flex items-center justify-between px-2">
         <div className="w-2 h-2 rounded-full bg-green-500/80 animate-pulse ml-1" />
         <div className="w-1.5 h-1.5 rounded-full bg-ink-muted/50 mr-1" />
      </div>

      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-bg-soft">
        
        {/* Status Bar */}
        <div className="flex items-center justify-between px-6 pt-4 text-[11px] font-medium text-ink">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <span className="font-bold tracking-tighter">5G</span>
            <div className="w-5 h-2.5 border border-ink rounded-[3px] p-[1px] flex relative">
              <div className="bg-ink w-full h-full rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="mt-4 flex items-center justify-between px-4">
          <span className="font-heading text-lg font-bold text-ink">
            Stikbook
          </span>
          <span className="h-8 w-8 rounded-full bg-surface shadow-sm border border-border" />
        </div>

        {/* Feed */}
        <div className="mt-4 space-y-4 px-3 pb-24 h-full overflow-y-auto no-scrollbar">
          {posts.map((post, i) => (
            <article
              key={i}
              className="overflow-hidden rounded-2xl border border-border/50 bg-surface shadow-sm"
            >
              <div className="flex items-center gap-2.5 px-4 py-3">
                <span className="h-8 w-8 rounded-full bg-gold-soft" />
                <div className="flex-1">
                  <p className="text-[12px] font-semibold text-ink leading-tight">{post.name}</p>
                  <p className="text-[10px] text-ink-muted leading-tight mt-0.5">{post.tag}</p>
                </div>
                <span className="rounded-full bg-gold-soft px-3 py-1 text-[10px] font-semibold text-ink">
                  Follow
                </span>
              </div>
              <div
                className={cn(
                  "aspect-square w-full bg-gradient-to-br opacity-90",
                  post.gradient
                )}
              />
              <div className="px-4 py-3">
                <p className="text-[12px] text-ink line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>
                <div className="mt-2.5 flex items-center gap-4 text-[11px] text-ink-muted font-medium">
                  <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5" /> 124</span>
                  <span className="flex items-center gap-1">💬 12</span>
                  <span className="flex items-center gap-1">↗ 8</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Glassmorphic Bottom Nav */}
        <div className="absolute inset-x-0 bottom-0 border-t border-border/50 bg-surface/80 backdrop-blur-xl px-6 py-4 pb-6">
          <div className="flex items-center justify-between text-ink-muted">
            <Home className="h-6 w-6 text-ink" strokeWidth={2.25} />
            <Search className="h-6 w-6" />
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-ink shadow-md shadow-gold/20 transform transition-transform hover:scale-105">
              <Plus className="h-5 w-5" />
            </span>
            <Heart className="h-6 w-6" />
            <User className="h-6 w-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

