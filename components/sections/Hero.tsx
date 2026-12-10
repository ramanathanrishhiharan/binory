"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { ButtonLink } from "@/components/ui/Button";
import { MiniSite } from "@/components/ui/MiniSite";
import { Sticker } from "@/components/ui/Sticker";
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
      <div className="relative w-full overflow-hidden  pt-[84px]">
        {/* <Image
          src="/sky.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none object-cover object-bottom"
        /> */}

        <div className="px-3 sm:px-5">
          <div className="mx-auto max-w-[1700px]">
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6">
              {/* Copy: centred between the left edge of the background and the start of the images */}
              <div className="px-5 pt-12 sm:px-10 sm:pt-16 lg:flex lg:justify-center lg:px-10 lg:py-24">
                <div className="w-full max-w-[37rem]">
                  <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE, delay: 0.04 }}
                    className="max-w-[140ch] text-[44px] font-medium leading-[0.98] tracking-[-0.035em] text-ink sm:text-[64px] lg:text-[56px]"
                  >
                    {headline} <span className="text-tang">{highlight}</span>
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: EASE, delay: 0.08 }}
                    className="mt-6 max-w-[140ch] text-[17px] leading-[1.55] text-ink-2 sm:text-[19px]"
                  >
                    When someone asks about your business, you should have a
                    link you’re proud to send. We design and build websites
                    where people can explore your services, see your work and
                    get in touch.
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
              <div className="marquee-pause relative hidden h-[720px] grid-cols-2 gap-4 overflow-hidden pr-6 lg:grid">
                <Column kinds={SITE_ORDER_A} direction="up" />
                <Column kinds={SITE_ORDER_B} direction="down" />
                {/* <Sticker
                  className="left-[-18px] top-[150px] rotate-[-6deg]"
                  label="Bookings"
                  value="2× in 8 weeks"
                /> */}
                {/* <Sticker
                  className="bottom-[120px] right-10 rotate-[5deg]"
                  label="PageSpeed"
                  value="98 / 100"
                /> */}
              </div>

              {/* Mobile & tablet: two horizontal carousels */}
              <div className="marquee-pause relative -mt-2 flex flex-col gap-3 overflow-hidden pb-6 lg:hidden">
                <Row
                  kinds={[...SITE_ORDER_A, ...SITE_ORDER_B]}
                  direction="left"
                />
                <Row
                  kinds={[...SITE_ORDER_B, ...SITE_ORDER_A]}
                  direction="right"
                />
              </div>
            </div>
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