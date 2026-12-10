"use client";

import { Check, MousePointer2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { VISUAL, type PointId, type Visual } from "@/lib/work";

/**
 * Illustrations for the Work section. Each scene is a short looping "screen recording":
 * things appear in order, a cursor moves and clicks, then it fades out and replays.
 * Everything is driven by one tick counter `t` (0..TOTAL-1), so each scene is a simple timeline.
 * Plays only while on screen; shows a finished still frame for reduced-motion users.
 */

const SM = "text-[clamp(11px,2.7cqw,14px)]";
const MD = "text-[clamp(13px,3.3cqw,17px)]";

const TOTAL = 22; // ticks per loop
const TICK_MS = 400; // ~9.9s loop
const FADE_AT = 19; // scene fades out from this tick
const STILL = 14; // frame shown for reduced motion



const THUMBS = [
  "bg-gradient-to-br from-tang-soft to-tang",
  "bg-gradient-to-br from-sky to-sky-3",
  "bg-gradient-to-br from-butter to-sun",
];

/* ---------- timeline ---------- */

function useTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const h = () => setReduced(mq.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setT((x) => (x + 1) % TOTAL), TICK_MS);
    return () => clearInterval(id);
  }, [inView, reduced]);

  return { ref, t: reduced ? STILL : t };
}

/** Transition speed; instant on the reset tick so the loop restarts cleanly. */
const speed = (t: number) => (t === 0 ? "duration-0" : "duration-500");

/** Fade/slide an element in once the timeline reaches tick `at`. */
function pop(t: number, at: number, active = false) {
  return cn(
    "transition-all ease-out",
    speed(t),
    t >= at
      ? cn("opacity-100 translate-y-0", active ? "scale-[1.04]" : "scale-100")
      : "opacity-0 translate-y-[3cqw] scale-95",
  );
}

/* ---------- building blocks ---------- */

function Stage({ t, className, children }: { t: number; className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "flex w-full flex-col transition-opacity",
        t >= FADE_AT ? "opacity-0 duration-700" : "opacity-100 duration-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Ghost bar that "fills in" to its width. */
function Bar({ w, on, className }: { w: string; on: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "block h-[2.4cqw] min-h-[8px] rounded-full bg-[var(--skel)] transition-[width] duration-700 ease-out",
        className,
      )}
      style={{ width: on ? w : "0%" }}
    />
  );
}

function Ghost({ w, h, className }: { w: string; h: string; className?: string }) {
  return (
    <span className={cn("block rounded-[2.6cqw] bg-[var(--skel)]", className)} style={{ width: w, height: h }} />
  );
}

/** The crisp, highlighted element. */
function Spot({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative rounded-[3cqw] bg-white p-[4cqw] shadow-[0_2.4cqw_5cqw_-2cqw_rgba(15,20,25,0.35)] ring-1 ring-ink/5",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Glides in from the corner when `show` is true, shrinks slightly when `pressed` (a click). */
function Cursor({
  t,
  show,
  pressed,
  className,
}: {
  t: number;
  show: boolean;
  pressed: boolean;
  className?: string;
}) {
  return (
    <MousePointer2
      aria-hidden
      strokeWidth={1.6}
      className={cn(
        "pointer-events-none absolute z-10 size-[clamp(18px,4.6cqw,26px)] fill-ink stroke-white drop-shadow-md transition-all ease-out",
        t === 0 ? "duration-0" : "duration-700",
        show ? "translate-x-0 translate-y-0 opacity-100" : "translate-x-[12cqw] translate-y-[9cqw] opacity-0",
        pressed && "scale-75",
        className,
      )}
    />
  );
}

/* ---------- the four scenes ---------- */

function DoScene({ kicker, headline, t }: Visual["do"] & { t: number }) {
  const words = headline.split(" ");
  const bars = ["72%", "54%", "36%"];
  const pressed = t === 11;

  return (
    <Stage t={t} className="gap-[4cqw]">
      <div className={cn("flex items-center gap-[2.4cqw]", pop(t, 1))}>
        <span className="size-[6cqw] min-h-[20px] min-w-[20px] shrink-0 rounded-full bg-[var(--skel)]" />
        <Ghost w="30%" h="2.4cqw" className="min-h-[8px] rounded-full" />
        <Ghost w="16%" h="2.4cqw" className="min-h-[8px] rounded-full" />
      </div>

      <Spot className={cn(pop(t, 2), "transition-shadow", pressed && "ring-2 ring-tang/60")}>
        <p className={cn(SM, "font-medium uppercase tracking-[0.08em] text-tang-2")}>{kicker}</p>
        <p className="mt-[1.5cqw] text-[clamp(22px,6.6cqw,36px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
          {words.map((w, i) => (
            <span
              key={i}
              className={cn(
                "mr-[0.25em] inline-block transition-all ease-out",
                speed(t),
                t >= 3 + i ? "translate-y-0 opacity-100" : "translate-y-[1.2cqw] opacity-0",
              )}
            >
              {w}
            </span>
          ))}
        </p>
        <Cursor t={t} show={t >= 8 && t < 17} pressed={pressed} className="-bottom-[2.4cqw] right-[5cqw]" />
      </Spot>

      <div className="flex flex-col gap-[2.2cqw]">
        {bars.map((w, j) => (
          <Bar key={w} w={w} on={t >= 12 + j} />
        ))}
      </div>
    </Stage>
  );
}

function HowScene({ steps, t }: { steps: string[]; t: number }) {
  const appearAt = [2, 4, 6];
  const doneAt = [7, 10, 13];

  return (
    <Stage t={t} className="gap-[3.2cqw]">
      <Ghost w="46%" h="6cqw" className={cn("min-h-[18px]", pop(t, 1))} />

      {steps.map((label, i) => {
        const done = t >= doneAt[i];
        const shown = t >= appearAt[i];
        return (
          <div key={label} className={cn("flex", i === 1 && "justify-end")}>
            <Spot
              className={cn(
                "inline-flex max-w-full items-center gap-[2.6cqw] rounded-full p-[2cqw] pr-[4.5cqw] transition-all ease-out",
                speed(t),
                shown
                  ? "translate-x-0 opacity-100"
                  : cn("opacity-0", i === 1 ? "translate-x-[7cqw]" : "-translate-x-[7cqw]"),
              )}
            >
              <span
                className={cn(
                  SM,
                  "grid size-[6.6cqw] min-h-[24px] min-w-[24px] shrink-0 place-items-center rounded-full font-semibold text-white transition-colors duration-300",
                  done ? "bg-emerald-500" : "bg-ink",
                )}
              >
                {done ? <Check aria-hidden strokeWidth={3} className="size-[55%]" /> : i + 1}
              </span>
              <span className={cn(MD, "truncate font-medium text-ink")}>{label}</span>
              <Cursor
                t={t}
                show={t >= doneAt[i] - 2 && t < doneAt[i] + 2}
                pressed={t === doneAt[i]}
                className="-bottom-[3cqw] right-[2cqw]"
              />
            </Spot>
          </div>
        );
      })}

      <Ghost w="36%" h="6cqw" className={cn("ml-auto min-h-[18px]", pop(t, 14))} />
    </Stage>
  );
}

function MadeScene({ items, t }: { items: Visual["made"]; t: number }) {
  // Highlight each card in turn: 3 ticks each, starting at t = 7
  const active = t >= 7 && t < 16 ? Math.floor((t - 7) / 3) : -1;
  const pressed = active >= 0 && (t - 7) % 3 === 1;

  return (
    <Stage t={t} className="gap-[3cqw]">
      {items.map((m, i) => (
        <Spot
          key={m.title}
          className={cn(
            "flex items-center gap-[3.2cqw] p-[2.2cqw] pr-[4cqw]",
            pop(t, 2 + i, active === i),
            active === i && "ring-2 ring-tang/50",
          )}
        >
          <span
            className={cn("size-[12cqw] min-h-[40px] min-w-[40px] shrink-0 rounded-[2cqw]", THUMBS[i % THUMBS.length])}
          />
          <span className="min-w-0 flex-1">
            <span className={cn(MD, "block truncate font-semibold text-ink")}>{m.title}</span>
            <span className={cn(SM, "block truncate text-ink-3")}>{m.meta}</span>
          </span>
          <Cursor t={t} show={active === i} pressed={pressed && active === i} className="-bottom-[3cqw] right-[4cqw]" />
        </Spot>
      ))}
    </Stage>
  );
}

function ContactScene({ title, meta, cta, done, t }: Visual["contact"] & { t: number }) {
  const sent = t >= 12;

  return (
    <Stage t={t} className="gap-[3.2cqw]">
      <div className={cn("flex items-end gap-[2.4cqw]", pop(t, 1))}>
        <span className="size-[6cqw] min-h-[20px] min-w-[20px] shrink-0 rounded-full bg-[var(--skel)]" />
        <Ghost w="54%" h="9cqw" className="min-h-[28px]" />
      </div>
      <Ghost w="40%" h="7cqw" className={cn("ml-auto min-h-[22px]", pop(t, 2))} />

      <Spot className={cn("flex items-center gap-[3cqw] rounded-[3.4cqw] p-[2.2cqw] pl-[4.2cqw]", pop(t, 3))}>
        <span className="min-w-0 flex-1">
          <span className={cn(MD, "block truncate font-semibold text-ink")}>{title}</span>
          {meta && <span className={cn(SM, "block truncate text-ink-3")}>{meta}</span>}
        </span>
        <span
          className={cn(
            MD,
            "inline-flex shrink-0 items-center gap-[1.4cqw] rounded-[2cqw] px-[4cqw] py-[2.6cqw] font-semibold text-white transition-all duration-300",
            sent ? "bg-emerald-500" : "bg-tang",
            t === 11 && "scale-95",
          )}
        >
          {sent && <Check aria-hidden strokeWidth={3} className="size-[1.1em]" />}
          {sent ? done : cta}
        </span>
        <Cursor t={t} show={t >= 8 && t < 16} pressed={t === 11} className="-bottom-[3.4cqw] right-[3cqw]" />
      </Spot>

      {/* "typing" reply after the message is sent */}
      <div
        className={cn(
          "flex w-[22%] min-w-[64px] items-center justify-center gap-[1.2cqw] rounded-full bg-[var(--skel)] py-[2.2cqw]",
          pop(t, 14),
        )}
      >
        {[0, 150, 300].map((d) => (
          <span
            key={d}
            className="size-[1.6cqw] min-h-[5px] min-w-[5px] animate-bounce rounded-full bg-white/80"
            style={{ animationDelay: `${d}ms` }}
          />
        ))}
      </div>
    </Stage>
  );
}

export function WorkVisual({ point }: { point: PointId }) {
  const { ref, t } = useTimeline();
  const v = VISUAL;

  return (
    <div ref={ref} className="w-full">
      {point === "do" && <DoScene {...v.do} t={t} />}
      {point === "how" && <HowScene steps={v.how} t={t} />}
      {point === "made" && <MadeScene items={v.made} t={t} />}
      {point === "contact" && <ContactScene {...v.contact} t={t} />}
    </div>
  );
}