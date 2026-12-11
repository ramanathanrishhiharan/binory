import Image from 'next/image'
import { CheckCircle2, Gauge, ShoppingBag, Sparkles, Check } from 'lucide-react'

import { IMG } from '@/lib/assets'

/**
 * Four small product previews used by the "What can we help you with?" cards.
 * Each one is a fixed 280 × 240 canvas drawn in markup, so it stays crisp at any pixel density.
 * Colours are written inline so nothing needs adding to globals.css.
 */

const SHADOW_LG = 'shadow-[0_16px_36px_-16px_rgba(16,24,40,0.28)]'
const SHADOW_MD = 'shadow-[0_12px_24px_-10px_rgba(16,24,40,0.3)]'
const SHADOW_SM = 'shadow-[0_6px_16px_-6px_rgba(16,24,40,0.25)]'

/* ---------------------------------------------------------------- Websites */

const PRODUCTS = [
  { name: 'Sand vase', price: '$62', pos: 'object-[15%_50%]' },
  { name: 'Drip jug', price: '$38', pos: 'object-[55%_50%]' },
  { name: 'Studio set', price: '$120', pos: 'object-[95%_50%]' },
]

export function StoreMockup() {
  return (
    <div className="relative h-[240px] w-[280px]" aria-hidden>
      {/* Storefront window, cropped by the card's bottom edge */}
      <div
        className={`absolute top-5 right-2 bottom-[-12px] left-[76px] overflow-hidden rounded-t-xl border xl:bottom-2 xl:rounded-xl border-black/8 bg-white ${SHADOW_LG}`}
      >
        <div className="flex items-center justify-between border-b border-black/6 px-3 py-2">
          <span className="text-[11px] font-semibold tracking-[-0.01em] text-[#2a211b]">Kandy Clay</span>
          <div className="flex items-center gap-2.5 text-[9px] text-black/50">
            <span>Shop</span>
            <span>Studio</span>
          </div>
        </div>
        <div className="relative">
          <div className="relative h-[92px] w-full">
            <Image src={IMG.ceramics} alt="" fill sizes="240px" className="object-cover" />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-white/85 px-3 py-1.5 backdrop-blur-sm">
            <p className="text-[11px] font-semibold text-[#2a211b]">Artisanal stoneware</p>
            <p className="text-[9px] text-black/55">Hand thrown in Kandy</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 px-2.5 pt-2.5">
          {PRODUCTS.map((p) => (
            <div key={p.name} className="min-w-0">
              <div className="relative h-12 w-full overflow-hidden rounded-md">
                <Image src={IMG.ceramics} alt="" fill sizes="80px" className={`object-cover ${p.pos}`} />
              </div>
              <p className="mt-1 truncate text-[9px] font-medium text-[#2a211b]">{p.name}</p>
              <p className="text-[9px] text-black/50 tabular-nums">{p.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cart chip */}
      <div
        className={`absolute top-[52px] right-0 flex items-center gap-1.5 rounded-full border border-black/6 bg-white py-1 pr-1 pl-2.5 text-[10px] font-medium text-ink ${SHADOW_SM}`}
      >
        <ShoppingBag className="h-3 w-3" strokeWidth={2} />
        Cart
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2f7a55] text-[9px] text-white">2</span>
      </div>

      {/* Featured product */}
      <div className={`absolute top-[118px] left-0 w-[88px] rounded-lg border border-black/6 bg-white p-1.5 ${SHADOW_MD}`}>
        <div className="relative h-[58px] w-full overflow-hidden rounded-md">
          <Image src={IMG.ceramics} alt="" fill sizes="88px" className="object-cover object-[70%_50%]" />
        </div>
        <p className="mt-1.5 px-0.5 text-[10px] font-semibold text-[#2a211b]">Speckled bowl</p>
        <p className="px-0.5 text-[9px] text-black/50 tabular-nums">LKR 4,500</p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- Software */

const ROWS = [
  { name: 'Subscriptions', amount: 'LKR 512k' },
  { name: 'Services', amount: 'LKR 330k' },
]

const ORDERS = [
  { id: '#2041', done: true },
  { id: '#2040', done: true },
  { id: '#2039', done: false },
]

export function DashboardMockup() {
  return (
    <div className="relative h-[240px] w-[280px]" aria-hidden>
      {/* Revenue panel, cropped by the card's bottom edge */}
      <div
        className={`absolute top-5 right-12 bottom-[-12px] left-0 overflow-hidden rounded-t-xl border border-black/8 bg-white p-3 ${SHADOW_LG}`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-black/55">Monthly revenue</span>
          <span className="rounded bg-black/[0.04] px-1.5 py-0.5 text-[9px] text-black/50">30 days</span>
        </div>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="text-[18px] font-semibold tracking-[-0.02em] text-ink tabular-nums">LKR 842k</span>
          <span className="text-[10px] font-medium text-[#2f7a55] tabular-nums">+16%</span>
        </div>
        <svg viewBox="0 0 200 56" className="mt-2 h-[56px] w-full" preserveAspectRatio="none">
          {[14, 28, 42].map((y) => (
            <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#000" strokeOpacity="0.05" />
          ))}
          <polyline
            points="0,46 18,42 36,44 54,34 72,38 90,28 108,32 126,20 144,24 162,14 180,17 200,8"
            fill="none"
            stroke="#3a62b0"
            strokeWidth="1.75"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="mt-3 max-w-[150px] space-y-1.5 border-t border-black/6 pt-2.5">
          {ROWS.map((r) => (
            <div key={r.name} className="flex items-center justify-between text-[9.5px]">
              <span className="text-black/60">{r.name}</span>
              <span className="text-ink tabular-nums">{r.amount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Phone */}
      <div
        className={`absolute top-[64px] right-0 h-[176px] w-[92px] rounded-t-[16px] border-[3px] border-b-0 border-[#1b1f26] bg-white px-2 pt-2 shadow-[0_16px_32px_-12px_rgba(16,24,40,0.4)]`}
      >
        <div className="mx-auto h-1 w-6 rounded-full bg-[#1b1f26]" />
        <p className="mt-2.5 text-[9px] text-black/50">Orders today</p>
        <p className="text-[16px] font-semibold tracking-[-0.02em] text-ink tabular-nums">128</p>
        <div className="mt-2 space-y-1.5">
          {ORDERS.map((o) => (
            <div key={o.id} className="flex items-center justify-between rounded-md bg-[#eef3fb] px-1.5 py-1">
              <span className="text-[9px] text-ink tabular-nums">{o.id}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${o.done ? 'bg-[#2f7a55]' : 'bg-[#a26a1c]'}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------- Hosting */

const BARS = [72, 80, 76, 88, 84, 92, 78, 86, 52, 82, 90, 94, 85, 79, 91, 96, 88, 83, 93, 98]

export function UptimeMockup() {
  return (
    <div className="relative h-[240px] w-[280px]" aria-hidden>
      {/* Uptime panel */}
      <div
        className={`absolute top-[44px] right-2 left-4 rounded-xl border border-black/8 bg-white p-3 ${SHADOW_LG}`}
      >
        <div className="flex items-baseline justify-between">
          <span className="text-[10px] font-medium text-black/55">Uptime · last 24h</span>
          <span className="text-[16px] font-semibold tracking-[-0.02em] text-ink tabular-nums">99.98%</span>
        </div>
        <div className="mt-3 flex h-[72px] items-end gap-[3px]">
          {BARS.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-t-[2px] ${h < 60 ? 'bg-[#a26a1c]/70' : 'bg-[#2f7a55]'}`}
              style={{ height: `${h}%`, opacity: h < 60 ? 1 : 0.55 + (h / 100) * 0.45 }}
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-[9px] text-black/45 tabular-nums">
          <span>12am</span>
          <span>6am</span>
          <span>12pm</span>
          <span>6pm</span>
        </div>
      </div>

      {/* Status chip */}
      <div
        className={`absolute top-[18px] right-0 flex items-center gap-1.5 rounded-full border border-black/6 bg-white px-2.5 py-1 text-[10px] font-medium text-ink ${SHADOW_SM}`}
      >
        <CheckCircle2 className="h-3 w-3 text-[#2f7a55]" strokeWidth={2.25} />
        All systems operational
      </div>

      {/* Speed chip */}
      <div
        className={`absolute bottom-[4px] left-0 flex items-center gap-2 rounded-lg border border-black/6 bg-white px-2.5 py-2 ${SHADOW_MD}`}
      >
        <Gauge className="h-4 w-4 text-ink-2" strokeWidth={2} />
        <div>
          <p className="text-[10px] font-medium text-ink">Page speed 98</p>
          <p className="text-[9px] text-black/50 tabular-nums">LCP 1.2s</p>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------------- AI */

const STEPS = ['Order #2041 updated', 'Courier booked', 'Customer notified']

export function AutomationMockup() {
  return (
    <div className="relative h-[240px] w-[280px]" aria-hidden>
      {/* Customer question */}
      <div className="absolute top-4 left-12 flex items-start gap-1.5">
        <Image
          src={IMG.portrait}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6 rounded-full object-cover object-top ring-2 ring-white"
        />
        <div
          className={`w-[168px] rounded-xl rounded-tl-sm border border-black/6 bg-white px-2.5 py-2 text-[10px] leading-[1.4] text-ink shadow-[0_6px_16px_-8px_rgba(16,24,40,0.22)]`}
        >
          Do you deliver to Galle this week?
        </div>
      </div>

      {/* Assistant reply */}
      <div className="absolute top-[64px] right-0 w-[184px] rounded-xl rounded-tr-sm bg-ink px-2.5 py-2 shadow-[0_12px_24px_-10px_rgba(16,24,40,0.45)]">
        <div className="flex items-center gap-1 text-[9px] font-medium text-white/60">
          <Sparkles className="h-2.5 w-2.5" strokeWidth={2} />
          AI assistant
        </div>
        <p className="mt-1 text-[10px] leading-[1.4] text-white">Yes, 2–3 days. I&apos;ve booked a courier for your order.</p>
      </div>

      {/* Workflow steps */}
      <div className="absolute top-[138px] left-2">
        <span className="absolute top-3 bottom-3 left-[9px] w-px bg-[#b04a5a]/30" />
        {STEPS.map((s) => (
          <div key={s} className="relative mb-2 flex items-center gap-2 last:mb-0">
            <span className="flex h-[19px] w-[19px] items-center justify-center rounded-full border border-[#efd0d5] bg-white">
              <Check className="h-2.5 w-2.5 text-[#b04a5a]" strokeWidth={2.5} />
            </span>
            <span className="rounded-md border border-black/6 bg-white px-2 py-1 text-[10px] text-ink shadow-[0_4px_10px_-6px_rgba(16,24,40,0.2)]">
              {s}
            </span>
          </div>
        ))}
      </div>

      {/* Volume */}
      <div className={`absolute right-0 bottom-[18px] w-[104px] rounded-lg border border-black/6 bg-white p-2.5 ${SHADOW_MD}`}>
        <p className="text-[9px] text-black/50">Handled by AI</p>
        <p className="text-[18px] font-semibold tracking-[-0.02em] text-ink tabular-nums">1,284</p>
        <p className="text-[9px] text-black/50">enquiries this month</p>
      </div>
    </div>
  )
}