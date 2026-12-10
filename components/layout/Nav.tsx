'use client'

import type { ReactNode } from 'react'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'

import { ButtonLink } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { siteConfig } from '@/lib/site'

const LINKS = [
  { label: 'Home', href: '#services' },
  { label: 'About', href: '#process' },
  { label: 'Services', href: '#work' },
  { label: 'Work', href: '#stories' },
  { label: 'Blogs', href: '#blogs' },
]

/** Link whose text rolls up on hover: the old text leaves, an identical copy rolls in from below. */
/** Link whose text rolls up on hover: the black text leaves, a gray copy rolls in from below. */
function RollLink({ href, className = '', children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={`group inline-flex rounded-lg px-3.5 py-2 text-[15px] font-medium text-ink ${className}`}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full motion-reduce:transition-none">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full text-ink-3 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0 motion-reduce:transition-none"
        >
          {children}
        </span>
      </span>
    </a>
  )
}

export function Nav({ ctaLabel, defaultOpen = false }: { ctaLabel: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <header className="sticky top-0 z-50 px-3 sm:px-5">
<nav className="relative mx-auto flex h-[65px] max-w-[1550px] items-center justify-between rounded-b-[20px] bg-paper pl-4 pr-3 sm:pr-6 shadow-[0_1px_0_rgba(15,20,25,0.06),0_10px_28px_-14px_rgba(15,20,25,0.22)] ring-1 ring-ink/5 sm:pl-5">        <div className="flex items-center gap-6">
  <a href="#top" aria-label="Binory home">
  <Logo />
</a>

<ul className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-4 md:flex">
  {LINKS.map((l) => (
    <li key={l.href}>
      <RollLink href={l.href}>{l.label}</RollLink>
    </li>
  ))}
</ul>
</div>

        <div className="flex items-center gap-1.5">
          {/* <RollLink href="#contact" className="hidden whitespace-nowrap lg:inline-flex">
            {siteConfig.email}
          </RollLink> */}
          <ButtonLink href="#contact" size="sm" arrow className="hidden gap-1.5 sm:inline-flex">
            {ctaLabel}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-[10px] bg-cloud text-ink transition-colors duration-150 hover:bg-sky md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="absolute inset-x-0 top-[calc(100%+8px)] origin-top rounded-2xl bg-paper p-2 shadow-[0_20px_40px_-16px_rgba(15,20,25,0.3)] ring-1 ring-ink/5 md:hidden"
            >
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium text-ink hover:bg-cloud"
                >
                  {l.label}
                  <ArrowRight className="size-4 text-ink-3" />
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 rounded-[10px] bg-ink px-4 py-3.5 text-base font-medium text-white"
              >
                {ctaLabel}
                <ArrowRight className="size-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}