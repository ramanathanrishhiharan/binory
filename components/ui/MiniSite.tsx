import type { ReactNode } from 'react'
import Image from 'next/image'

import { IMG, type SiteKind } from '@/lib/assets'
import { cn } from '@/lib/utils'

const SIZES = '(min-width: 1024px) 360px, 300px'

/**
 * A miniature, real-looking client website used as "proof" across the Binory site.
 * Built in markup rather than screenshots so every word stays crisp at any size.
 */
export function MiniSite({ kind, className = '' }: { kind: SiteKind; className?: string }) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl bg-paper shadow-[0_1px_0_rgba(15,20,25,0.04),0_12px_32px_-12px_rgba(15,20,25,0.25)] ring-1 ring-ink/5',
        className,
      )}
    >
      <BrowserBar url={URLS[kind]} />
      <div className="relative aspect-[4/3] w-full overflow-hidden">{SITES[kind]}</div>
    </div>
  )
}

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-line bg-cloud px-2.5 py-1.5">
      <span className="size-[7px] rounded-full bg-[#ff6159]" />
      <span className="size-[7px] rounded-full bg-[#ffbd2e]" />
      <span className="size-[7px] rounded-full bg-[#28c941]" />
      <span className="ml-2 truncate rounded-md bg-paper px-2 py-0.5 text-[9px] font-medium text-ink-3">{url}</span>
    </div>
  )
}

const URLS: Record<SiteKind, string> = {
  villa: 'lagoonstays.lk',
  ceramics: 'kandyclay.com',
  founder: 'brillia.co',
  sneaker: 'stride.run',
  cafe: 'pourhouse.lk',
  food: 'riceandcurry.co',
}

function MiniNav({ name, light = false, cta }: { name: string; light?: boolean; cta: string }) {
  return (
    <div
      className={cn(
        'absolute inset-x-0 top-0 z-10 flex items-center justify-between px-3 py-2 text-[8px] font-medium',
        light ? 'text-white' : 'text-ink',
      )}
    >
      <span className="text-[10px] font-semibold tracking-tight">{name}</span>
      <span className="hidden gap-2.5 opacity-80 sm:flex">
        <span>Shop</span>
        <span>About</span>
        <span>Journal</span>
      </span>
      <span className={cn('rounded-full px-2 py-0.5', light ? 'bg-white text-ink' : 'bg-ink text-white')}>{cta}</span>
    </div>
  )
}

const SITES: Record<SiteKind, ReactNode> = {
  villa: (
    <>
      <Image src={IMG.villa} alt="" fill sizes={SIZES} className="object-cover" />
      <div className="absolute inset-0 bg-[#0b1a26]/45" />
      <MiniNav name="Lagoon Stays" light cta="Book" />
      <div className="absolute inset-x-3 bottom-3 text-white">
        <p className="text-[8px] font-medium uppercase tracking-wider opacity-85">Mirissa · 4 villas</p>
        <p className="mt-0.5 text-[17px] font-semibold leading-[1.05] tracking-tight">
          Wake up to the
          <br />
          Indian Ocean.
        </p>
        <div className="mt-2 flex items-center gap-1.5 rounded-full bg-white p-0.5 pl-2 text-[8px] text-ink">
          <span className="flex-1 truncate">12 – 16 Aug · 2 guests</span>
          <span className="rounded-full bg-sun px-2 py-1 font-semibold">Check dates</span>
        </div>
      </div>
    </>
  ),
  ceramics: (
    <div className="absolute inset-0 grid grid-cols-[1.1fr_1fr] bg-[#f4ede3]">
      <MiniNav name="Kandy Clay" cta="Cart · 2" />
      <div className="flex flex-col justify-end p-3 pb-3">
        <p className="font-serif text-[18px] italic leading-[1.02] text-[#3b2a1f]">
          Made slowly,
          <br />
          by hand.
        </p>
        <p className="mt-1.5 text-[8px] leading-snug text-[#6d5a4b]">Small-batch stoneware thrown in our Kandy studio.</p>
        <div className="mt-2 grid grid-cols-3 gap-1">
          {['#c8794f', '#d9c7a8', '#8a9a7b'].map((c) => (
            <div key={c} className="aspect-square rounded-md" style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="relative">
        <Image src={IMG.ceramics} alt="" fill sizes={SIZES} className="object-cover object-[70%_center]" />
      </div>
    </div>
  ),
  founder: (
    <div className="absolute inset-0 bg-[#18324a]">
      <div className="absolute inset-y-0 right-0 w-[55%]">
        <Image src={IMG.portrait} alt="" fill sizes={SIZES} className="object-cover object-top" />
      </div>
      <MiniNav name="Brillia" light cta="Book a call" />
      <div className="absolute bottom-3 left-3 w-[52%] text-white">
        <p className="text-[8px] font-medium text-[#d7f56b]">● Strategy studio</p>
        <p className="mt-1 text-[15px] font-semibold leading-[1.08] tracking-tight">
          Growth plans that <span className="rounded bg-[#d7f56b] px-1 italic text-[#18324a]">ship.</span>
        </p>
        <span className="mt-2 inline-block rounded-full bg-[#d7f56b] px-2 py-1 text-[8px] font-semibold text-[#18324a]">
          Get my plan →
        </span>
      </div>
    </div>
  ),
  sneaker: (
    <div className="absolute inset-0 bg-[#f8cd4f]">
      <Image src={IMG.sneaker} alt="" fill sizes={SIZES} className="scale-110 object-cover" />
      <MiniNav name="STRIDE" cta="Bag" />
      <p className="absolute left-3 top-8 text-[26px] font-bold leading-[0.9] tracking-tighter text-ink">
        RUN
        <br />
        LIGHTER
      </p>
      <div className="absolute bottom-3 left-3 rounded-lg bg-white px-2 py-1 text-[8px] shadow-sm">
        <p className="font-semibold">Aero 2 · Sunrise</p>
        <p className="text-ink-3">LKR 38,500</p>
      </div>
      <span className="absolute bottom-3 right-3 rounded-full bg-ink px-2 py-1 text-[8px] font-semibold text-white">
        Add to bag
      </span>
    </div>
  ),
  cafe: (
    <div className="absolute inset-0 flex flex-col bg-[#fbf7f1]">
      <div className="relative h-[58%]">
        <Image src={IMG.cafe} alt="" fill sizes={SIZES} className="object-cover" />
        <div className="absolute inset-0 bg-[#1d140e]/35" />
        <MiniNav name="Pour House" light cta="Order ahead" />
        <p className="absolute bottom-2 left-3 text-[16px] font-semibold leading-none tracking-tight text-white">
          Good coffee, Colombo 07.
        </p>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-1.5 p-2.5 text-[8px]">
        {[
          ['Flat white', '850'],
          ['Iced latte', '950'],
          ['Cardamom bun', '650'],
        ].map(([n, p]) => (
          <div key={n} className="flex flex-col justify-between rounded-lg bg-white p-1.5 ring-1 ring-[#eadfd1]">
            <span className="font-semibold text-[#3a2a1e]">{n}</span>
            <span className="text-[#8c7563]">LKR {p}</span>
          </div>
        ))}
      </div>
    </div>
  ),
  food: (
    <div className="absolute inset-0 grid grid-cols-[1fr_1.15fr] bg-[#123a2a]">
      <MiniNav name="Rice & Curry Co." light cta="Reserve" />
      <div className="flex flex-col justify-end p-3 text-white">
        <p className="text-[15px] font-semibold leading-[1.05] tracking-tight">Lunch, the way amma made it.</p>
        <p className="mt-1.5 text-[8px] text-white/75">Open daily 11–3 · Galle Fort</p>
        <span className="mt-2 w-fit rounded-full bg-[#f6b73c] px-2 py-1 text-[8px] font-semibold text-[#123a2a]">
          See today’s curries
        </span>
      </div>
      <div className="relative">
        <Image src={IMG.food} alt="" fill sizes={SIZES} className="object-cover" />
      </div>
    </div>
  ),
}
