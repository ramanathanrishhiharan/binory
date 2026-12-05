import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

const VARIANTS = {
  /** Solid dark button. */
  dark: "bg-ink text-white",
  /** White button, for use on dark cards. */
  light: "bg-paper text-ink",
  /** Translucent white button with a thin ring, for use on the sky background. */
  outline: "bg-paper/80 text-ink ring-1 ring-ink/10",
  /** Soft grey button with a ring. */
  soft: "bg-cloud text-ink ring-1 ring-line",
  /** Tangerine, the loudest button on the site. Use it for the main action. */
  accent: "bg-tang text-white",
};

const SIZES = {
  sm: "px-4 py-2.5 text-[15px]",
  md: "px-5 py-3 text-[15px]",
  lg: "px-6 py-3.5 text-base",
  xl: "px-7 py-4 text-base",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  /** Show the arrow that rolls upward on hover. */
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
};

const ROLL =
  "absolute inset-0 size-4 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none";

/** Rounded-rectangle link styled as a button. Works in both server and client components. */
export function ButtonLink({
  href,
  children,
  variant = "dark",
  size = "md",
  arrow = false,
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center gap-2 whitespace-nowrap rounded-[10px] font-medium",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
    >
      {children}
      {arrow && (
        <span className="relative block size-4 shrink-0 overflow-hidden">
          {/* The arrow you see: slides up and out on hover */}
          <ArrowRight className={cn(ROLL, "group-hover:-translate-y-full")} />
          {/* A copy waiting below: rolls up to take its place */}
          <ArrowRight
            aria-hidden
            className={cn(ROLL, "translate-y-full group-hover:translate-y-0")}
          />
        </span>
      )}
    </a>
  );
}