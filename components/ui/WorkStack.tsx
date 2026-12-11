import { Slide, ROW_A } from "@/components/ui/WorkSlides";

// What a visitor learns, paired with the ROW_A preview that shows it
const ITEMS = [
  { label: "What you do", slide: ROW_A[0] },
  { label: "What you charge", slide: ROW_A[2] },
  { label: "How to reach you", slide: ROW_A[4] },
];

/** Phone and tablet version of the Work previews: a simple vertical list, no motion or controls. */
export function WorkStack({ className }: { className?: string }) {
  return (
    <ol className={className}>
      {ITEMS.map(({ label, slide: { id, site, url, Page } }, i) => (
        <li key={id} className="mt-8 flex flex-col items-center first:mt-0">
          <h3 className="mb-3 flex w-[324px] max-w-full items-center gap-3 text-[18px] font-semibold tracking-tight sm:w-[360px]">
            <span className="grid size-7 place-items-center rounded-full bg-ink text-[13px] text-white">
              {i + 1}
            </span>
            {label}
          </h3>
          {/* The zoom keeps the 324px preview inside very narrow phones */}
          <div className="max-[359px]:[zoom:0.88]">
            <Slide page="Example" site={site} url={url}>
              <Page />
            </Slide>
          </div>
        </li>
      ))}
    </ol>
  );
}