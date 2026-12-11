import Image from "next/image";
import type { ReactNode } from "react";

import { IMG } from "@/lib/assets";
import { cn } from "@/lib/utils";

const RATES = [
  ["Garden Villa", "Sleeps 2", "38,000"],
  ["Lagoon Suite", "Sleeps 3", "52,000"],
];

/** A handwritten note stuck over the edge of the phone */
function Note({ children, className }: { children: ReactNode; className: string }) {
  return (
    <p
      className={cn(
        "absolute z-10 rounded-full bg-tang px-4 py-1 font-hand text-[22px] font-bold leading-tight text-white shadow-lg",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Phone and tablet version of the Work section: one whole website, labelled with what visitors learn */
export function WorkPhone({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-[2rem] bg-ink px-6 py-10", className)}>
      <div className="mx-auto max-w-[300px] rounded-[2.75rem] bg-white/15 p-2">
        <div className="rounded-[2.25rem] bg-paper text-ink">
          <div className="relative">
            <Note className="-right-4 top-14 rotate-3">What you do</Note>
            <div className="relative h-[270px] overflow-hidden rounded-t-[2.25rem]">
              <Image src={IMG.villa} alt="" fill sizes="300px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/40" />
              <p className="absolute left-6 top-5 text-[15px] font-semibold text-white">Lagoon Stays</p>
              <p className="absolute bottom-5 left-5 text-[28px] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
                Wake up to the
                <br />
                Indian Ocean.
              </p>
            </div>
          </div>

          <div className="relative px-5 pb-2 pt-8">
            <Note className="-left-4 -top-4 -rotate-3">What you charge</Note>
            {RATES.map(([name, sleeps, price]) => (
              <div key={name} className="flex items-center justify-between border-b border-line py-3">
                <p className="text-[15px] font-semibold">
                  {name}
                  <span className="block text-[13px] font-normal text-ink-3">{sleeps}</span>
                </p>
                <p className="text-[14px] font-semibold tabular-nums">LKR {price}</p>
              </div>
            ))}
          </div>

          <div className="relative px-5 pb-6 pt-10">
            <Note className="-right-4 top-1 rotate-2">How to reach you</Note>
            <p className="rounded-full bg-ink py-3 text-center text-[15px] font-semibold text-white">
              Message us
            </p>
            <p className="mt-3 text-center text-[13px] text-ink-3">Mirissa, Sri Lanka</p>
          </div>
        </div>
      </div>
    </div>
  );
}