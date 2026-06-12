import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  as: HeadingLevel = "h2",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-narrow",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">
          {eyebrow}
        </p>
      )}
      <HeadingLevel
        className={cn(
          "font-heading font-semibold tracking-tight text-ink text-balance",
          HeadingLevel === "h1" && "text-4xl md:text-5xl",
          HeadingLevel === "h2" && "text-3xl md:text-4xl",
          HeadingLevel === "h3" && "text-2xl"
        )}
      >
        {title}
      </HeadingLevel>
      {description && (
        <p className="mt-3 text-base text-ink-muted text-pretty md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
