import { Check, Minus } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { IMG } from "@/lib/assets";

export function Statement() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="max-w-[18ch] text-left text-[34px] font-medium leading-[1.12] tracking-[-0.03em] sm:mx-auto sm:text-center sm:text-[34px] lg:text-[36px]">
          <span className="text-tang">Built</span> to look good. Engineered to{" "}
          <span className="text-tang">perform.</span>
        </h2>
        <p className="mt-5 max-w-[36rem] text-left text-[17px] leading-relaxed text-ink-2 sm:mx-auto sm:text-center sm:text-[19px]">
          Most websites are assembled. Ours are planned and built for the people
          who will use them.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-[0.9fr_1.1fr] md:gap-5 lg:mt-16">
          {/* Typical agency */}
          <article className="flex flex-col rounded-[1.75rem] bg-cloud p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-[22px] font-medium tracking-tight text-ink-2">
              Typical
              <span className="rounded-full border border-ink/25 px-3 py-0.5 text-[18px]">
                agency
              </span>
            </h3>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-3">
              You get a site that looks like the last one they made, and the one
              before that.
            </p>
            <ul className="mt-6 space-y-3 text-[16px] text-ink-2">
              {[
                "Starts with a list of pages",
                "A template with minor tweaks",
                "Handed over, then silence",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-paper text-ink-3 ring-1 ring-line">
                    <Minus className="size-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <p className="text-[14px] text-ink-3">What you walk away with</p>
              <p className="mt-1 text-[22px] font-medium tracking-tight text-ink-3 line-through decoration-ink/30">
                A template with your logo
              </p>
            </div>
          </article>

          {/* Binory way */}
          <article className="relative flex flex-col overflow-hidden rounded-[1.75rem] bg-ink p-6 text-white sm:p-8">
            <h3 className="flex items-center gap-2 text-[22px] font-medium tracking-tight">
              Binory
              <span className="rounded-full bg-tang px-3 py-0.5 text-[18px] text-white">
                way
              </span>
            </h3>
            <p className="mt-4 max-w-[30rem] text-[16px] leading-relaxed text-white/75">
              You get a site built around how your customers decide to buy.
            </p>
            <ul className="mt-6 space-y-3 text-[16px] text-white/90">
              {[
                "Starts with the questions your customers ask",
                "Designed and built by one in-house team",
                "Looked after once it’s live",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-tang text-white">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-10">
              <div>
                <p className="text-[14px] text-white/60">
                  What you walk away with
                </p>
                <p className="mt-1 text-[22px] font-medium tracking-tight sm:text-[26px]">
                  A website that wins work
                </p>
              </div>
              <ButtonLink href="#contact" variant="light" arrow>
                Start a project
              </ButtonLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
