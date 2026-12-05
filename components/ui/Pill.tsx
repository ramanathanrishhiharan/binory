import Image from 'next/image'

/** Tiny rounded image that sits inline inside a heading. */
export function Pill({ src }: { src: string }) {
  return (
    <span className="relative mx-0.5 inline-block h-[0.82em] w-[1.5em] translate-y-[0.06em] overflow-hidden rounded-full bg-[#f1f1f1] align-baseline ring-1 ring-ink/5">
      <Image src={src} alt="" fill sizes="120px" className="scale-[1.35] object-cover" />
    </span>
  )
}
