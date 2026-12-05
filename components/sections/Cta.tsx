import { Check } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

const PROMISES = [
  "Reply within one working day",
  "Rough price up front",
  "No obligation",
];

export function Cta({ ctaLabel }: { ctaLabel: string }) {
  const startHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent("New project enquiry")}`;

  return (
    <section id="contact" className="px-3 pt-14 sm:px-5 sm:pt-24">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[1.5rem] bg-ink px-5 py-9 text-center text-white sm:rounded-[2rem] sm:px-10 sm:py-12">
        {/* Warm glow from the top */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(242,84,27,0.38),transparent_70%)]"
        />
        {/* Fine dot grid that fades out toward the edges */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(65%_75%_at_50%_35%,black,transparent)]"
        />

        <div className="relative mx-auto max-w-[760px]">
          <h2 className="text-balance text-[clamp(20px,5vw,42px)] font-medium leading-[1.1] tracking-[-0.035em]">
            Ready to show your customers what you{" "}
            <span className="text-tang">do best?</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[30rem] text-[14px] leading-relaxed text-white/70 sm:text-[16px]">
            Let’s build a website that helps people see your business in a whole
            new way.
          </p>

          <div className="mt-5 flex justify-center sm:mt-6">
            <ButtonLink
              href={startHref}
              variant="light"
              size="lg"
              arrow
              className="w-full justify-center transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] sm:w-auto sm:px-8"
            >
              {ctaLabel}
            </ButtonLink>
          </div>

          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[13px] text-white/65">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-center gap-1.5">
                <Check className="size-4 shrink-0 text-tang" strokeWidth={3} />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
