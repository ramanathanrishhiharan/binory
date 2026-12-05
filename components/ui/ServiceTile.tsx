import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

/** Coloured card used in the "What can we help you with?" grid. */
export function ServiceTile({
  className,
  title,
  body,
  tags,
  children,
}: {
  className: string
  title: string
  body: string
  tags: string[]
  children: ReactNode
}) {
  return (
    <article className={cn('flex flex-col overflow-hidden rounded-[1.25rem] p-4 sm:p-5', className)}>
      <h3 className="text-[18px] font-semibold tracking-tight">{title}</h3>
      <p className="mt-1.5 max-w-[30rem] text-[14px] leading-snug text-ink-2">{body}</p>
      <ul className="mt-3 flex flex-wrap gap-1">
        {tags.map((t) => (
          <li key={t} className="rounded-full bg-paper/70 px-2.5 py-0.5 text-[12px] font-medium text-ink-2">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-auto">{children}</div>
    </article>
  )
}