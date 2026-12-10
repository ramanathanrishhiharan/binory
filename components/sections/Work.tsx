import { ButtonLink } from "@/components/ui/Button";
import { WorkBlock } from "@/components/ui/WorkBlock";
import { POINTS } from "@/lib/work";

export function Work({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section id="work" className="bg-[#f5f5f7] py-14 sm:py-24">
      <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1fr)_30rem] xl:gap-12">
          <h2 className="text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[40px] sm:leading-[1.08] lg:text-[38px] lg:leading-[1.05] xl:text-[36px]">
            When someone visits your website, what will they learn about{" "}
            <span className="text-tang">you?</span>
          </h2>

          <div>
            <p className="text-[16px] leading-relaxed text-ink-2 sm:text-[17px]">
              Here’s what a first-time visitor picks up from sites we’ve built, and
              where on the page they learn it.
            </p>
            <ButtonLink href="#contact" size="md" arrow className="mt-5">
              {ctaLabel}
            </ButtonLink>
          </div>
        </div>

        {/* One feature block per thing a visitor learns, alternating sides */}
        <div className="mt-12 flex flex-col gap-14 sm:mt-16 sm:gap-20 lg:gap-24">
          {POINTS.map((point, i) => (
            <WorkBlock key={point.id} point={point} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}