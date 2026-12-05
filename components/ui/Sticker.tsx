import { cn } from '@/lib/utils'

/** Small floating stat card used on top of the hero carousels. */
export function Sticker({ className, label, value }: { className?: string; label: string; value: string }) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute z-10 rounded-2xl bg-paper px-4 py-3 shadow-[0_16px_32px_-14px_rgba(15,20,25,0.35)] ring-1 ring-ink/5',
        className,
      )}
    >
      <p className="text-[12px] font-medium text-ink-3">{label}</p>
      <p className="text-[18px] font-semibold tracking-tight text-ink">{value}</p>
    </div>
  )
}
