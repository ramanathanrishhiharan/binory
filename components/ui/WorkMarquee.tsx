"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The track holds this many copies of the slides; sliding by one copy's width loops it seamlessly. */
const COPIES = 3;

const EDGE_FADE = "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)";

/**
 * A row of slides that drifts sideways forever.
 * - pauses while the pointer is over it, and while it is off screen
 * - reduced-motion users get a plain, swipeable row instead of animation
 * - uses the Web Animations API, so no keyframes need adding to globals.css
 */
export function WorkMarquee({
  children,
  duration = 60,
  reverse = false,
  className,
}: {
  children: ReactNode;
  /** seconds for one full loop */
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<Animation | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced || typeof track.animate !== "function") return;

    const anim = track.animate(
      [{ transform: "translate3d(0,0,0)" }, { transform: `translate3d(-${100 / COPIES}%,0,0)` }],
      {
        duration: duration * 1000,
        iterations: Infinity,
        easing: "linear",
        direction: reverse ? "reverse" : "normal",
      },
    );
    animRef.current = anim;

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? anim.play() : anim.pause()));
    if (track.parentElement) io.observe(track.parentElement);

    return () => {
      io.disconnect();
      anim.cancel();
      animRef.current = null;
    };
  }, [duration, reverse, reduced]);

  return (
    <div
      className={cn("overflow-hidden", reduced && "overflow-x-auto", className)}
      style={{ maskImage: EDGE_FADE, WebkitMaskImage: EDGE_FADE }}
      onPointerEnter={() => animRef.current?.pause()}
      onPointerLeave={() => animRef.current?.play()}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {Array.from({ length: reduced ? 1 : COPIES }).map((_, i) => (
          <div
            key={i}
            aria-hidden={i > 0 ? true : undefined}
            className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}