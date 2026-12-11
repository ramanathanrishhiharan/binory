import { ButtonLink } from "@/components/ui/Button";
import { Slide, ROW_A, ROW_B, type SlideDef } from "@/components/ui/WorkSlides";
import { WorkMarquee } from "@/components/ui/WorkMarquee";

function Row({ slides, ...props }: { slides: SlideDef[]; duration: number; reverse?: boolean }) {
  return (
    <WorkMarquee {...props}>
      {slides.map(({ id, page, site, url, Page }) => (
        <Slide key={id} page={page} site={site} url={url}>
          <Page />
        </Slide>
      ))}
    </WorkMarquee>
  );
}

export function Work({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section id="work" className="relative overflow-hidden bg-[#f5f5f7] py-12 sm:py-24">
      {/* Soft background glow: blue from the left, a touch of orange from the right, fading into white at the top and bottom */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-sky [mask-image:radial-gradient(65%_85%_at_0%_75%,black,transparent_72%)]" />
        <div className="absolute inset-0 bg-sky opacity-60 [mask-image:radial-gradient(40%_50%_at_15%_10%,black,transparent_70%)]" />
        <div className="absolute inset-0 bg-tang opacity-30 [mask-image:radial-gradient(60%_75%_at_100%_75%,black,transparent_72%)]" />
        <div className="absolute inset-x-0 top-0 h-[12%] bg-gradient-to-b from-white to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-b from-transparent to-white" />
      </div>

      {/* Desktop: text on the left, the two sliding rows on the right · Mobile: text first, rows below */}
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8 lg:grid lg:grid-cols-[26rem_minmax(0,1fr)] lg:items-center lg:gap-12">
        <div>
          <h2 className="max-w-[26ch] text-[30px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[40px] sm:leading-[1.08] lg:max-w-none lg:text-[38px] lg:leading-[1.05] xl:text-[36px]">
            When someone visits your website, what will they learn about{" "}
            <span className="text-tang">you?</span>
          </h2>
          <p className="mt-4 max-w-[36rem] text-[16px] leading-relaxed text-ink-2 sm:text-[17px]">
            Show your customers what you do, how you work and what you’ve created. When they see how you can help, give them an easy way to get in touch.
          </p>
          <ButtonLink href="#contact" size="md" arrow className="mt-5">
            {ctaLabel}
          </ButtonLink>
        </div>

        {/* Runs edge to edge on phones, and bleeds off the right edge of the screen on desktop */}
        <div className="-mr-4 -ml-4 mt-8 flex min-w-0 flex-col gap-4 sm:-mr-8 sm:-ml-8 sm:mt-14 sm:gap-6 lg:mt-0 lg:ml-0 lg:mr-[calc(-1_*_max(2rem,_(100vw_-_1100px)_/_2_+_2rem))]">
          <Row slides={ROW_A} duration={70} />
          <Row slides={ROW_B} duration={80} reverse />
        </div>
      </div>
    </section>
  );
}