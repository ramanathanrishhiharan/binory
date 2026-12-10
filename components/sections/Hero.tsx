"use client";

import { motion } from "framer-motion";

import { ButtonLink } from "@/components/ui/Button";
import { MiniSite } from "@/components/ui/MiniSite";
import { SITE_ORDER_A, SITE_ORDER_B, type SiteKind } from "@/lib/assets";

const EASE = [0.23, 1, 0.32, 1] as const;

export function Hero({
  headline,
  highlight,
  ctaLabel,
}: {
  headline: string;
  highlight: string;
  ctaLabel: string;
}) {
  return (
    <section id="top" className="-mt-[72px] w-full">
      <div className="relative overflow-hidden bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              linear-gradient(180deg, transparent 60%, #ffffff 96%),
              radial-gradient(45% 55% at 8% 72%, rgba(255,214,186,0.65), transparent 70%),
              radial-gradient(40% 50% at 92% 18%, rgba(196,190,255,0.55), transparent 70%),
              radial-gradient(50% 45% at 50% 58%, rgba(255,255,255,0.6), transparent 70%),
              linear-gradient(180deg,
                #7dbcf2 0%,
                #9fd0f7 30%,
                #c9e6fb 58%,
                #eef7fe 82%,
                #ffffff 96%)
            `,
          }}
        />

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-10 lg:h-svh lg:min-h-[640px] lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)] lg:gap-16 lg:px-5 lg:pb-12 lg:pt-[120px]">
          {/* Copy */}
          <div className="px-5 pt-[120px] sm:px-10 sm:pt-[136px] lg:px-0 lg:pt-0">
            <div className="w-full max-w-[37rem]">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE, delay: 0.04 }}
                className="text-[44px] font-medium leading-[0.98] tracking-[-0.035em] text-ink sm:text-[64px] lg:text-[56px]"
              >
                {headline} <span className="text-tang">{highlight}</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE, delay: 0.08 }}
                className="mt-6 text-[17px] leading-[1.55] text-ink-2 sm:text-[19px]"
              >
                When someone asks about your business, you should have a link
                you’re proud to send. We design and build websites where people
                can explore your services, see your work and get in touch.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE, delay: 0.12 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <ButtonLink
                  href="#contact"
                  size="lg"
                  arrow
                  className="active:scale-[0.98]"
                >
                  {ctaLabel}
                </ButtonLink>
                <ButtonLink href="#work" size="lg" variant="outline">
                  See our work
                </ButtonLink>
              </motion.div>
            </div>
          </div>

          {/* Desktop: two vertical carousels */}
          <div className="marquee-pause relative hidden h-full grid-cols-2 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] lg:grid">
            <Column kinds={SITE_ORDER_A} direction="up" />
            <Column kinds={SITE_ORDER_B} direction="down" />
          </div>

          {/* Mobile & tablet: two horizontal carousels */}
          <div className="marquee-pause relative -mt-2 flex flex-col gap-3 overflow-hidden pb-6 lg:hidden">
            <Row kinds={[...SITE_ORDER_A, ...SITE_ORDER_B]} direction="left" />
            <Row kinds={[...SITE_ORDER_B, ...SITE_ORDER_A]} direction="right" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Column({
  kinds,
  direction,
}: {
  kinds: SiteKind[];
  direction: "up" | "down";
}) {
  const list = [...kinds, ...kinds];
  return (
    <div
      className={`flex flex-col gap-4 ${direction === "up" ? "marquee-up" : "marquee-down"}`}
    >
      {list.map((k, i) => (
        <MiniSite key={i} kind={k} />
      ))}
    </div>
  );
}

function Row({
  kinds,
  direction,
}: {
  kinds: SiteKind[];
  direction: "left" | "right";
}) {
  const list = [...kinds, ...kinds];
  return (
    <div
      className={`flex w-max gap-3 ${direction === "left" ? "marquee-left" : "marquee-right"}`}
    >
      {list.map((k, i) => (
        <MiniSite
          key={i}
          kind={k}
          className="w-[240px] shrink-0 sm:w-[300px]"
        />
      ))}
    </div>
  );
}