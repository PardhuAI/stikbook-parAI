import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "full" | "mark" | "wordmark";
  size?: "sm" | "md" | "lg" | "xl";
};

const SIZE_MAP: Record<NonNullable<LogoProps["size"]>, { height: number; width: number }> = {
  sm: { height: 24, width: 30 },
  md: { height: 32, width: 40 },
  lg: { height: 48, width: 60 },
  xl: { height: 80, width: 100 },
};

const MARK_SIZE: Record<NonNullable<LogoProps["size"]>, number> = {
  sm: 24,
  md: 32,
  lg: 48,
  xl: 80,
};

export function Logo({ className, variant = "full", size = "md" }: LogoProps) {
  if (variant === "mark") {
    return (
      <Link
        href="/"
        aria-label="Stikbook home"
        className={cn("inline-flex shrink-0", className)}
      >
        <span
          className="relative inline-block"
          style={{ width: MARK_SIZE[size], height: MARK_SIZE[size] }}
        >
          <Image
            src="/assets/logo.png"
            alt=""
            role="presentation"
            width={330}
            height={264}
            className="h-full w-auto object-contain"
            priority={size === "lg" || size === "xl"}
          />
        </span>
      </Link>
    );
  }

  const { height, width } = SIZE_MAP[size];

  return (
    <Link
      href="/"
      aria-label="Stikbook home"
      className={cn("inline-flex items-center gap-2", className)}
    >
      <span
        className="relative inline-block shrink-0"
        style={{ width, height }}
      >
        <Image
          src="/assets/logo.png"
          alt=""
          role="presentation"
          width={330}
          height={264}
          className="h-full w-auto object-contain"
          priority={variant === "wordmark" || size === "xl"}
        />
      </span>
      {variant === "full" && (
        <span className="font-heading text-base font-semibold tracking-tight text-ink">
          Stikbook
        </span>
      )}
    </Link>
  );
}
