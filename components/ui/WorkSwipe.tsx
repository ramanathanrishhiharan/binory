import { Slide, ROW_A } from "@/components/ui/WorkSlides";
import { cn } from "@/lib/utils";

/** Phone and tablet version of the Work previews: one swipeable row, with the next card peeking in. */
export function WorkSwipe({ className }: { className?: string }) {
  return (
    <div className={cn("-mx-4 sm:-mx-8", className)}>
      <ul className="flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:scroll-px-8 sm:gap-5 sm:px-8">
        {ROW_A.map(({ id, page, site, url, Page }) => (
          // The zoom shrinks the card on narrow phones so the next one still shows
          <li key={id} className="shrink-0 snap-start max-[389px]:[zoom:0.88] max-[339px]:[zoom:0.8]">
            <Slide page={page} site={site} url={url}>
              <Page />
            </Slide>
          </li>
        ))}
      </ul>
    </div>
  );
}