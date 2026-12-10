import { WorkVisual } from "@/components/ui/WorkVisual";
import { cn } from "@/lib/utils";
import { PANEL, type Point } from "@/lib/work";

/**
 * One thing a visitor learns (e.g. "What they do"): an illustration on one side,
 * and on the other a label, a heading and a short description.
 */
export function WorkBlock({ point, flip = false }: { point: Point; flip?: boolean }) {
  const tone = PANEL[point.id];

  return (
    <article className="grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
      {/* Illustration: first on phones, alternates sides on desktop */}
      <div className={cn("order-2", flip ? "lg:order-1" : "lg:order-2")}>
        <div
          className={cn(
            "@container relative flex overflow-hidden rounded-[24px] lg:aspect-square lg:rounded-[28px]",
            tone.shell,
          )}
        >
          {tone.glow && (
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(242,84,27,0.35),transparent_70%)]"
            />
          )}
          <div className="relative flex min-h-[22rem] flex-1 items-center justify-center p-[7cqw] sm:min-h-[26rem] lg:min-h-0">
            <div className="w-full">
              <WorkVisual point={point.id} />
            </div>
          </div>
        </div>
      </div>

      {/* Text */}
      {/* Text: first on phones */}
<div className={cn("order-1", flip ? "lg:order-2 lg:pl-6" : "lg:order-1 lg:pr-6")}>
        <span className="inline-flex rounded-full bg-paper px-3.5 py-1.5 text-[12px] font-medium uppercase tracking-[0.06em] text-ink shadow-[0_2px_10px_-3px_rgba(15,20,25,0.18)]">
          {point.tag}
        </span>
        <h3 className="mt-5 text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-[38px]">
          {point.title}
        </h3>
        <p className="mt-4 max-w-[30rem] text-[17px] leading-relaxed text-ink-2">{point.text}</p>
      </div>
    </article>
  );
}