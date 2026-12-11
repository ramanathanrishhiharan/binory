import Image from "next/image";
import type { CSSProperties } from "react";

import { StackSync } from "@/components/ui/StackSync";

export function Process() {
  return (
    <section
      id="process"
      className="px-5 pb-[calc(3.5rem_+_var(--stack-off,0px))] pt-8 sm:px-8 sm:pb-[calc(6rem_+_var(--stack-off,0px))] sm:pt-[72px]"
    >
      {/* flex column (not block) so the list's negative bottom margin really shortens this box */}
      <div className="mx-auto flex max-w-[1100px] flex-col">
        <StackSync />

        {/* Pinned header: stays under the nav on every screen size, and now scrolls away together with the cards */}
        <div className="sticky top-[72px] z-0 flex h-[160px] shrink-0 flex-col justify-end gap-2 bg-paper pb-4 pt-4 md:h-[166px] md:gap-3 md:pb-6">
          <h2 className="text-[26px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[34px] md:text-[34px] md:leading-[1.08]">
            How we bring your website to life.
          </h2>
          <p className="max-w-[36rem] text-[16px] leading-snug text-ink-2 sm:text-[16px] sm:leading-relaxed">
            Four steps, about six weeks, one team. You see and sign off every
            stage before we move to the next.
          </p>
        </div>

        <ol className="mb-[calc(var(--stack-off,0px)_*_-1)] mt-2 flex flex-col gap-4">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={`sticky z-10 top-[calc(240px+var(--i))] md:top-[calc(246px+var(--i))] grid gap-4 rounded-[1.5rem] p-4 shadow-[0_-10px_30px_-20px_rgba(15,20,25,0.35)] sm:gap-5 sm:rounded-[1.75rem] sm:p-8 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-10 ${s.bg}`}
              style={{ "--i": `${i * 14}px` } as CSSProperties}
            >
              <div className="order-2 md:order-1">
                <div className="flex items-center gap-3 text-[13px] font-medium text-ink-2 sm:text-[14px]">
                  <span className="grid size-7 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white sm:size-8 sm:text-[14px]">
                    {i + 1}
                  </span>
                  {s.when}
                </div>
                <h3 className="mt-3 text-[22px] font-medium tracking-tight sm:mt-4 sm:text-[34px]">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-[32rem] text-[16px] leading-relaxed text-ink-2 sm:mt-3 sm:text-[17px]">
                  {s.body}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-paper/80 px-3.5 py-1.5 text-[13px] text-ink-2 sm:mt-5 sm:px-4 sm:py-2 sm:text-[14px]">
                  You get{" "}
                  <span className="font-semibold text-ink">{s.out}</span>
                </p>
              </div>
              <div className="relative order-1 aspect-[2/1] overflow-hidden rounded-2xl bg-[#f3f3f3] sm:aspect-[16/9] sm:rounded-3xl md:order-2 md:aspect-[4/3]">
                <Image
                  src={s.img}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const STEPS = [
  {
    title: "Discovery & Brief",
    when: "Week 1",
    body: "We get to know your business, your customers and what you want your website to do. Together, we agree on what we’re building.",
    out: "a one-page brief",
    img: "/brief.png",
    bg: "bg-sky",
  },
  {
    title: "UX / Wireframing",
    when: "Weeks 1–2",
    body: "We map out the pages and sketch each layout so you can see how customers will find what they need.",
    out: "clickable wireframes",
    img: "/wireframe.png",
    bg: "bg-peach",
  },
  {
    title: "Visual Design",
    when: "Weeks 2–4",
    body: "We bring your brand into each page through colour, typography and imagery. You review the designs with us before we start building.",
    out: "every page, designed",
    img: "/visuald123.png",
    bg: "bg-lilac",
  },
  {
    title: "Development",
    when: "Weeks 4–6",
    body: "Our in-house team builds and tests your website across desktop and mobile. You get to try it yourself before it goes live.",
    out: "a live, tested site",
    img: "/developing2.png",
    bg: "bg-butter",
  },
];