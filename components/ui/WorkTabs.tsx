"use client";

import { useState } from "react";

import { Slide, ROW_A } from "@/components/ui/WorkSlides";
import { cn } from "@/lib/utils";

// Same order as ROW_A: home, services, pricing, about, contact
const LABELS = ["Home", "Services", "Pricing", "About", "Contact"];

/** Phone and tablet version of the Work previews: the visitor picks which page to look at. */
export function WorkTabs({ className }: { className?: string }) {
  const [active, setActive] = useState(0);
  const { page, site, url, Page } = ROW_A[active];

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <div className="flex flex-wrap justify-center gap-2">
        {LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-10 rounded-full border px-4 text-[14px] font-medium transition-colors",
              i === active ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink-2",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* The zoom keeps the 324px preview inside very narrow phones */}
      <div className="mt-5 max-[359px]:[zoom:0.88]">
        <Slide key={url} page={page} site={site} url={url}>
          <Page />
        </Slide>
      </div>
    </div>
  );
}