"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/ui/Button";
import { SiteMock } from "../ui/SiteMock";
import { CLIENTS, POINTS, type ClientId, type PointId } from "@/lib/work";

const EASE = [0.23, 1, 0.32, 1] as const;
const TOUR_MS = 4200;

export function Work({
  ctaLabel,
  autoplay = true,
}: {
  ctaLabel: string;
  autoplay?: boolean;
}) {
  const [clientId, setClientId] = useState<ClientId>("lagoon");
  const [point, setPoint] = useState<PointId>("do");
  const [touched, setTouched] = useState(false);
  const reduce = useReducedMotion();

  // Auto-tour: step through the four points, then move on to the next client.
  // Stops for good as soon as the visitor clicks or hovers anything.
  const touring = autoplay && !touched && !reduce;
  useEffect(() => {
    if (!touring) return;
    const t = setTimeout(() => {
      const i = POINTS.findIndex((p) => p.id === point);
      if (i === POINTS.length - 1) {
        const c = CLIENTS.findIndex((x) => x.id === clientId);
        setClientId(CLIENTS[(c + 1) % CLIENTS.length].id);
        setPoint("do");
      } else {
        setPoint(POINTS[i + 1].id);
      }
    }, TOUR_MS);
    return () => clearTimeout(t);
  }, [touring, point, clientId]);

  const client = CLIENTS.find((c) => c.id === clientId) ?? CLIENTS[0];
  const pointLabel = POINTS.find((p) => p.id === point)?.label ?? "";

  return (
    <section id="work" className="bg-cloud py-14 sm:py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1fr)_30rem] xl:gap-12">
          <h2 className="text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[40px] sm:leading-[1.08] lg:text-[38px] lg:leading-[1.05] xl:text-[46px]">
            When someone visits your website, what will they learn about{" "}
            <span className="text-tang">you?</span>
          </h2>

          <div>
            <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[17px]">
              Here’s what a first-time visitor picks up from sites we’ve built.
              Pick a client, then see each thing their customers learn, and
              where on the page they learn it.
            </p>
            <ButtonLink href="#contact" size="md" arrow className="mt-5">
              {ctaLabel}
            </ButtonLink>
          </div>
        </div>

        {/* Stage */}
        <div className="mt-8 overflow-hidden rounded-[22px] bg-ink p-2.5 text-white shadow-[0_30px_80px_-30px_rgba(15,20,25,0.55)] sm:mt-14 sm:rounded-[28px] sm:p-4">
          {/* Client switcher: scrolls sideways on small screens */}
          <div
            role="tablist"
            aria-label="Client websites"
            className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-2.5 [scrollbar-width:none] sm:pb-4 [&::-webkit-scrollbar]:hidden"
          >
            {CLIENTS.map((c) => {
              const active = c.id === clientId;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setTouched(true);
                    setClientId(c.id);
                    setPoint("do");
                  }}
                  className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full px-3.5 py-2 text-left transition-colors duration-150 sm:px-4 sm:py-2.5 ${
                    active
                      ? "bg-paper text-ink"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="text-[14px] font-semibold tracking-tight">
                    {c.name}
                  </span>
                  <span
                    className={`hidden text-[12px] sm:inline ${active ? "text-ink-3" : "text-white/40"}`}
                  >
                    {c.type}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-2.5 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
            {/* Left: what a visitor learns (sits under the site on phones) */}
            <div className="order-2 flex flex-col rounded-[18px] bg-white/[0.04] p-4 sm:rounded-[20px] sm:p-7 lg:order-1">
              <p className="text-[13px] text-white/50">
                A visitor to{" "}
                <span className="font-medium text-white/80">{client.url}</span>{" "}
                learns
              </p>

              <ul className="mt-3 flex flex-col sm:mt-4">
                {POINTS.map((p) => {
                  const active = p.id === point;
                  return (
                    <li
                      key={p.id}
                      className="border-t border-white/10 first:border-t-0"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setTouched(true);
                          setPoint(p.id);
                        }}
                        onMouseEnter={() => {
                          setTouched(true);
                          setPoint(p.id);
                        }}
                        className="group relative w-full py-3.5 text-left"
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`size-2 shrink-0 rounded-full transition-colors duration-150 ${
                              active
                                ? "bg-tang"
                                : "bg-white/20 group-hover:bg-white/40"
                            }`}
                          />
                          <span
                            className={`text-[15px] font-semibold tracking-tight transition-colors duration-150 ${
                              active
                                ? "text-white"
                                : "text-white/55 group-hover:text-white/80"
                            }`}
                          >
                            {p.label}
                          </span>
                        </span>
                        <AnimatePresence initial={false}>
                          {active && (
                            <motion.p
                              key={client.id + p.id}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: EASE }}
                              className="overflow-hidden pl-[18px] text-[14px] leading-relaxed text-white/70"
                            >
                              <span className="block pt-1.5">
                                {client.points[p.id]}
                              </span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                        {active && touring && (
                          <motion.span
                            key={client.id + p.id + "bar"}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: TOUR_MS / 1000,
                              ease: "linear",
                            }}
                            className="absolute inset-x-0 -bottom-px h-px origin-left bg-tang"
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* Result */}
              <div className="mt-5 border-t border-white/10 pt-5 sm:mt-6 sm:pt-6 lg:mt-auto">
                <div className="flex items-end gap-3">
                  <span className="text-[44px] font-semibold leading-none tracking-[-0.04em] text-tang sm:text-[52px]">
                    {client.result.stat}
                  </span>
                  <span className="max-w-[18ch] pb-1 text-[13px] leading-snug text-white/60">
                    {client.result.label}
                  </span>
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-white/85 sm:mt-5">
                  “{client.quote}”
                </blockquote>
                <div className="mt-3 flex items-center gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-tang-soft text-[11px] font-semibold text-tang">
                    {client.person
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span className="text-[13px] leading-tight">
                    <span className="block font-medium">{client.person}</span>
                    <span className="text-white/50">{client.role}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right: the site itself (first on phones) */}
            <div className="order-1 lg:order-2">
              <div className="overflow-hidden rounded-[18px] bg-paper ring-1 ring-white/10 sm:rounded-[20px]">
                <div className="flex items-center gap-1.5 border-b border-line bg-cloud px-3 py-2 sm:px-3.5 sm:py-2.5">
                  <span className="size-2 rounded-full bg-[#ff6159] sm:size-2.5" />
                  <span className="size-2 rounded-full bg-[#ffbd2e] sm:size-2.5" />
                  <span className="size-2 rounded-full bg-[#28c941] sm:size-2.5" />
                  <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-paper px-3 py-1 text-[11px] font-medium text-ink-3 sm:ml-3 sm:flex-none sm:px-10 sm:text-[12px]">
                    {client.url}
                  </span>
                </div>
                <div className="relative aspect-[4/3] w-full sm:aspect-[16/10.5]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={client.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24, ease: EASE }}
                      className="absolute inset-0"
                    >
                      <SiteMock
                        kind={client.id}
                        active={point}
                        label={pointLabel}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
}
