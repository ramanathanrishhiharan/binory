import Image from "next/image";

import { cn } from "@/lib/utils";

/** The Binory logo (public/logo.png). Size it with a height class, e.g. "h-10". */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/logo.svg"
      alt="Binory"
      width={349}
      height={117}
      priority
      className={cn("h-7 w-auto sm:h-8", className)}
    />
  );
}