import type { ReactNode } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

import { IMG } from "@/lib/assets";
import { cn } from "@/lib/utils";

/**
 * The slides in the Work section. Each one is a small, believable page from a made-up local business
 * (Home, Services, Pricing, About, Contact). They are drawn in markup so the words stay crisp,
 * and every business has its own palette and layout so the rows don't look templated.
 *
 * Each page is designed on a fixed 360 × 254 canvas; <Slide> scales it down on phones.
 */

/* ------------------------------------------------------------------ frame */

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="flex h-[30px] items-center gap-1.5 border-b border-line bg-cloud px-3">
      <span className="size-[7px] rounded-full bg-[#ff6159]" />
      <span className="size-[7px] rounded-full bg-[#ffbd2e]" />
      <span className="size-[7px] rounded-full bg-[#28c941]" />
      <span className="ml-2 truncate rounded-md bg-paper px-2 py-0.5 text-[9px] font-medium text-ink-3">{url}</span>
    </div>
  );
}

export function Slide({
  page,
  site,
  url,
  children,
}: {
  page: string;
  site: string;
  url: string;
  children: ReactNode;
}) {
  return (
    <figure className="w-[324px] shrink-0 sm:w-[360px]">
      <div className="relative h-[256px] w-[324px] sm:h-[284px] sm:w-[360px]">
        <div className="absolute top-0 left-0 h-[284px] w-[360px] origin-top-left scale-90 overflow-hidden rounded-[16px] bg-paper shadow-[0_1px_0_rgba(15,20,25,0.04),0_14px_32px_-14px_rgba(15,20,25,0.28)] ring-1 ring-ink/5 sm:scale-100">
          <BrowserBar url={url} />
          <div className="relative h-[254px] w-full overflow-hidden">{children}</div>
        </div>
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-1">
        <span className="text-[14px] font-medium text-ink">{page}</span>
        <span className="truncate text-[12px] text-ink-3">{site}</span>
      </figcaption>
    </figure>
  );
}

/* --------------------------------------------------------------- helpers */

function Nav({
  name,
  links,
  cta,
  accent,
  invert = false,
  serif = false,
}: {
  name: string;
  links: string[];
  cta: string;
  accent: string;
  invert?: boolean;
  serif?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-[32px] shrink-0 items-center justify-between px-4 text-[8px] font-medium",
        invert ? "text-white" : "text-ink",
      )}
    >
      <span className={cn("text-[11px] font-semibold tracking-tight", serif && "font-serif")}>{name}</span>
      <span className="flex gap-3 opacity-80">
        {links.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </span>
      <span className={cn("rounded-full px-2.5 py-1", accent)}>{cta}</span>
    </div>
  );
}

function Photo({ src, pos = "object-center", className }: { src: string; pos?: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={src} alt="" fill sizes="360px" className={cn("object-cover", pos)} />
    </div>
  );
}

/* ------------------------------------------------------------------ pages */

/** Home · Lagoon Stays (villas in Mirissa) */
function HomeLagoon() {
  return (
    <div className="relative h-full w-full">
      <Photo src={IMG.villa} className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a26]/80 via-[#0b1a26]/25 to-[#0b1a26]/45" />
      <div className="absolute inset-x-0 top-0">
        <Nav invert name="Lagoon Stays" links={["Villas", "Gallery", "Offers"]} cta="Book" accent="bg-white text-ink" />
      </div>
      <div className="absolute inset-x-4 bottom-4 text-white">
        <p className="text-[8px] font-medium tracking-[0.14em] text-white/80 uppercase">Mirissa · 4 private villas</p>
        <p className="mt-1 text-[24px] leading-[1.02] font-semibold tracking-[-0.03em]">
          Wake up to the
          <br />
          Indian Ocean.
        </p>
        <div className="mt-3 flex items-center rounded-full bg-white p-1 pl-3 text-[8.5px] text-ink">
          <span className="flex-1">12 – 16 Aug</span>
          <span className="flex-1 border-l border-ink/10 pl-3">2 guests</span>
          <span className="rounded-full bg-sun px-3 py-1.5 font-semibold">Check dates</span>
        </div>
      </div>
    </div>
  );
}

/** Services · Brillia (strategy studio) */
const BRILLIA_SERVICES = [
  ["01", "Brand strategy", "Positioning, messaging and naming.", "2–3 weeks"],
  ["02", "Website design", "Built to convert. Live in four weeks.", "From LKR 180k"],
  ["03", "Growth retainer", "Monthly tests, reporting and support.", "LKR 60k / mo"],
];

function ServicesBrillia() {
  return (
    <div className="flex h-full flex-col bg-[#f4f2ec] text-[#18324a]">
      <Nav name="Brillia" links={["Services", "Work", "About"]} cta="Book a call" accent="bg-[#18324a] text-white" />
      <div className="px-4 pt-3">
        <p className="text-[8px] font-medium tracking-[0.14em] text-[#18324a]/55 uppercase">Services</p>
        <p className="mt-1 text-[20px] leading-[1.05] font-semibold tracking-[-0.03em]">
          Three ways we help
          <br />
          small teams grow.
        </p>
      </div>
      <div className="mx-4 mt-3 divide-y divide-[#18324a]/10 border-y border-[#18324a]/10">
        {BRILLIA_SERVICES.map(([n, title, desc, price]) => (
          <div key={n} className="flex items-center gap-3 py-2.5">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#d7f56b] text-[8px] font-semibold">{n}</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-semibold">{title}</span>
              <span className="block truncate text-[8px] text-[#18324a]/60">{desc}</span>
            </span>
            <span className="shrink-0 text-[8px] font-medium tabular-nums">{price}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pricing · Pour House (coffee subscription) */
const POUR_PLANS = [
  { name: "Starter", size: "250g · fortnightly", price: "1,900", feats: ["1 origin", "Free delivery"] },
  { name: "House", size: "500g · fortnightly", price: "3,400", feats: ["2 origins", "Free delivery", "Skip anytime"], featured: true },
  { name: "Office", size: "1kg · weekly", price: "9,800", feats: ["Any blend", "Monthly invoice"] },
];

function PricingPour() {
  return (
    <div className="flex h-full flex-col bg-[#fbf7f1] text-[#3a2a1e]">
      <Nav name="Pour House" links={["Menu", "Beans", "Visit"]} cta="Order ahead" accent="bg-[#3a2a1e] text-white" />
      <div className="px-4 pt-2 text-center">
        <p className="text-[18px] font-semibold tracking-[-0.03em]">Fresh beans, on repeat.</p>
        <p className="mt-0.5 text-[8.5px] text-[#8c7563]">Roasted in Colombo 07 · Pause or skip anytime</p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 px-4">
        {POUR_PLANS.map((p) => (
          <div
            key={p.name}
            className={cn(
              "flex flex-col rounded-lg p-2.5",
              p.featured ? "bg-[#3a2a1e] text-white" : "bg-white ring-1 ring-[#eadfd1]",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold">{p.name}</span>
              {p.featured && <span className="rounded-full bg-tang px-1.5 py-px text-[6px] font-semibold text-white">Popular</span>}
            </div>
            <span className={cn("text-[7px]", p.featured ? "text-white/60" : "text-[#8c7563]")}>{p.size}</span>
            <p className="mt-2 flex items-baseline gap-0.5">
              <span className="text-[7px]">LKR</span>
              <span className="text-[15px] leading-none font-semibold tracking-tight tabular-nums">{p.price}</span>
              <span className={cn("text-[7px]", p.featured ? "text-white/60" : "text-[#8c7563]")}>/mo</span>
            </p>
            <ul className="mt-2 space-y-1">
              {p.feats.map((f) => (
                <li key={f} className="flex items-center gap-1 text-[7.5px]">
                  <Check className="size-2.5 shrink-0 text-tang" strokeWidth={3} />
                  {f}
                </li>
              ))}
            </ul>
            <span
              className={cn(
                "mt-2.5 rounded-full py-1 text-center text-[7.5px] font-semibold",
                p.featured ? "bg-white text-[#3a2a1e]" : "bg-[#3a2a1e] text-white",
              )}
            >
              Subscribe
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** About · Kandy Clay (ceramics studio) */
const CLAY_STATS = [
  ["2017", "Founded"],
  ["1,200+", "Pieces shipped"],
  ["100%", "Hand thrown"],
];

function AboutClay() {
  return (
    <div className="flex h-full flex-col bg-[#f4ede3] text-[#3b2a1f]">
      <Nav serif name="Kandy Clay" links={["Shop", "Studio", "Journal"]} cta="Cart · 2" accent="bg-[#3b2a1f] text-white" />
      <div className="grid flex-1 grid-cols-[0.9fr_1.1fr] gap-4 px-4 pt-1 pb-4">
        <Photo src={IMG.ceramics} pos="object-[30%_center]" className="rounded-xl" />
        <div className="flex flex-col justify-center">
          <p className="text-[7.5px] font-medium tracking-[0.14em] text-[#8a6a4f] uppercase">Our story</p>
          <p className="mt-1 font-serif text-[18px] leading-[1.05] italic">
            Two potters, one
            <br />
            wood-fired kiln.
          </p>
          <p className="mt-2 text-[8px] leading-snug text-[#6d5a4b]">
            We started in a garage in Peradeniya. Every piece is still thrown, glazed and fired by hand.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-1 border-t border-[#3b2a1f]/10 pt-2">
            {CLAY_STATS.map(([v, l]) => (
              <div key={l}>
                <p className="text-[10px] font-semibold tabular-nums">{v}</p>
                <p className="text-[6.5px] text-[#8a6a4f]">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Contact · Rice & Curry Co. (restaurant in Galle Fort) */
function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-white/10 px-2 py-1.5">
      <p className="text-[6.5px] tracking-wider text-white/50 uppercase">{label}</p>
      <p className="text-[8.5px]">{value}</p>
    </div>
  );
}

function ContactRice() {
  return (
    <div className="flex h-full flex-col bg-[#123a2a] text-white">
      <Nav invert name="Rice & Curry Co." links={["Menu", "Catering", "Contact"]} cta="Reserve" accent="bg-[#f6b73c] text-[#123a2a]" />
      <div className="grid flex-1 grid-cols-[1.15fr_1fr] gap-4 px-4 pt-2 pb-4">
        <div>
          <p className="text-[8px] tracking-[0.14em] text-[#f6b73c] uppercase">Contact</p>
          <p className="mt-1 text-[17px] leading-[1.05] font-semibold tracking-tight">
            Book a table
            <br />
            for lunch.
          </p>
          <div className="mt-3 space-y-1.5">
            <Field label="Name" value="Nimali Perera" />
            <Field label="Date & time" value="Sat 14 Sep · 12:30" />
            <Field label="Guests" value="4 people" />
          </div>
          <span className="mt-2.5 inline-block rounded-full bg-[#f6b73c] px-3 py-1.5 text-[8px] font-semibold text-[#123a2a]">
            Request table
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <Photo src={IMG.food} className="h-[74px] shrink-0 rounded-lg" />
          <div className="text-[8px] leading-snug text-white/70">
            <p className="font-medium text-white">Galle Fort</p>
            <p>22 Church Street, Galle</p>
            <p className="mt-1.5 font-medium text-white">Open daily</p>
            <p>11:00 – 15:00</p>
            <p className="mt-1.5">+94 91 223 4567</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** About · Brillia (founder-led studio) */
const BRILLIA_CLIENTS = ["Ceylon Tea Co.", "Mora", "Salt & Co."];

function AboutBrillia() {
  return (
    <div className="flex h-full flex-col bg-[#18324a] text-white">
      <Nav invert name="Brillia" links={["Services", "Work", "About"]} cta="Book a call" accent="bg-[#d7f56b] text-[#18324a]" />
      <div className="grid flex-1 grid-cols-[0.85fr_1.15fr] gap-4 px-4 pt-1 pb-4">
        <Photo src={IMG.portrait} pos="object-top" className="rounded-xl" />
        <div className="flex flex-col justify-center">
          <p className="text-[8px] font-medium tracking-[0.14em] text-[#d7f56b] uppercase">About</p>
          <p className="mt-1 text-[17px] leading-[1.05] font-semibold tracking-[-0.03em]">Founder-led, since 2019.</p>
          <p className="mt-2 text-[8px] leading-snug text-white/70">
            Anika started Brillia after ten years at Colombo agencies. You work with her, not a junior.
          </p>
          <p className="mt-3 text-[7px] tracking-[0.14em] text-white/50 uppercase">Worked with</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {BRILLIA_CLIENTS.map((c) => (
              <span key={c} className="rounded-full bg-white/10 px-2 py-1 text-[7.5px]">
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Home · Stride (running shoes) */
function HomeStride() {
  return (
    <div className="relative h-full bg-[#f8cd4f]">
      <Image src={IMG.sneaker} alt="" fill sizes="360px" className="scale-110 object-cover" />
      <div className="absolute inset-x-0 top-0">
        <Nav name="STRIDE" links={["Men", "Women", "Trail", "Sale"]} cta="Bag (1)" accent="bg-ink text-white" />
      </div>
      <p className="absolute top-11 left-4 text-[34px] leading-[0.88] font-bold tracking-[-0.04em] text-ink">
        RUN
        <br />
        LIGHTER
      </p>
      <span className="absolute top-11 right-4 rounded-full bg-white/80 px-2 py-0.5 text-[7px] font-medium text-ink">
        Free shipping over LKR 15,000
      </span>
      <div className="absolute bottom-4 left-4 rounded-lg bg-white p-2 shadow-sm">
        <p className="text-[9px] font-semibold">Aero 2 · Sunrise</p>
        <p className="text-[8px] text-ink-3">217 g · LKR 38,500</p>
      </div>
      <span className="absolute right-4 bottom-4 rounded-full bg-ink px-3 py-1.5 text-[8px] font-semibold text-white">
        Add to bag
      </span>
    </div>
  );
}

/** Services · Kandy Clay (workshops, custom orders, wholesale) */
const CLAY_SERVICES = [
  { title: "Wheel workshop", meta: "3 hours · LKR 6,500", pos: "object-[20%_50%]" },
  { title: "Custom tableware", meta: "4–6 weeks · by quote", pos: "object-[60%_50%]" },
  { title: "Wholesale for cafés", meta: "From 24 pieces", pos: "object-[95%_50%]" },
];

function ServicesClay() {
  return (
    <div className="flex h-full flex-col bg-[#f4ede3] text-[#3b2a1f]">
      <Nav serif name="Kandy Clay" links={["Shop", "Studio", "Journal"]} cta="Cart · 2" accent="bg-[#3b2a1f] text-white" />
      <div className="px-4 pt-2">
        <p className="font-serif text-[19px] leading-[1.05] italic">
          Workshops, custom
          <br />
          orders &amp; wholesale.
        </p>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 px-4">
        {CLAY_SERVICES.map((s) => (
          <div key={s.title}>
            <Photo src={IMG.ceramics} pos={s.pos} className="h-[86px] rounded-lg" />
            <p className="mt-1.5 text-[9px] font-semibold">{s.title}</p>
            <p className="text-[7.5px] text-[#8a6a4f]">{s.meta}</p>
            <p className="mt-1 text-[8px] font-medium underline underline-offset-2">Enquire</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Pricing · Lagoon Stays (rates per villa) */
const LAGOON_RATES = [
  { name: "Garden Villa", sleeps: "Sleeps 2", price: "38,000", pos: "object-[15%_50%]" },
  { name: "Lagoon Suite", sleeps: "Sleeps 3", price: "52,000", pos: "object-[55%_50%]" },
  { name: "Family Villa", sleeps: "Sleeps 6", price: "84,000", pos: "object-[90%_50%]" },
];

function PricingLagoon() {
  return (
    <div className="flex h-full flex-col bg-[#f3f6f7] text-[#0b1a26]">
      <Nav name="Lagoon Stays" links={["Villas", "Gallery", "Offers"]} cta="Book" accent="bg-[#0b1a26] text-white" />
      <div className="px-4 pt-1.5">
        <p className="text-[19px] font-semibold tracking-[-0.03em]">Villa rates</p>
        <p className="text-[8px] text-[#0b1a26]/55">Per night · breakfast included · 15% off Apr – Sep</p>
      </div>
      <div className="mx-4 mt-3 space-y-2">
        {LAGOON_RATES.map((r) => (
          <div key={r.name} className="flex items-center gap-3 rounded-xl bg-white p-1.5 pr-3 ring-1 ring-[#0b1a26]/5">
            <Photo src={IMG.villa} pos={r.pos} className="size-8 shrink-0 rounded-lg" />
            <span className="min-w-0 flex-1">
              <span className="block text-[9.5px] font-semibold">{r.name}</span>
              <span className="block text-[7.5px] text-[#0b1a26]/55">{r.sleeps}</span>
            </span>
            <span className="text-[10px] font-semibold tabular-nums">LKR {r.price}</span>
            <span className="rounded-full bg-[#0b1a26] px-2.5 py-1 text-[8px] font-semibold text-white">Book</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Contact · Pour House (café) */
const POUR_HOURS = [
  ["Mon – Fri", "7:00 – 17:00"],
  ["Sat – Sun", "8:00 – 16:00"],
];

function ContactPour() {
  return (
    <div className="flex h-full flex-col bg-[#fbf7f1] text-[#3a2a1e]">
      <Nav name="Pour House" links={["Menu", "Beans", "Visit"]} cta="Order ahead" accent="bg-[#3a2a1e] text-white" />
      <div className="grid flex-1 grid-cols-2 gap-4 px-4 pt-2 pb-4">
        <div className="flex flex-col">
          <p className="text-[8px] tracking-[0.14em] text-[#8c7563] uppercase">Visit us</p>
          <p className="mt-1 text-[19px] leading-[1.05] font-semibold tracking-[-0.03em]">
            Good coffee,
            <br />
            Colombo 07.
          </p>
          <p className="mt-2 text-[8.5px] leading-snug text-[#6d5a4b]">
            42 Horton Place
            <br />
            Colombo 07
          </p>
          <div className="mt-2">
            {POUR_HOURS.map(([d, h]) => (
              <div key={d} className="flex justify-between border-t border-[#eadfd1] py-1 text-[8px]">
                <span className="text-[#6d5a4b]">{d}</span>
                <span className="font-medium tabular-nums">{h}</span>
              </div>
            ))}
          </div>
          <span className="mt-auto w-fit rounded-full border border-[#3a2a1e]/25 px-3 py-1 text-[8px] font-semibold">
            Get directions
          </span>
        </div>
        <div className="relative overflow-hidden rounded-xl">
          <Image src={IMG.cafe} alt="" fill sizes="180px" className="object-cover" />
          <div className="absolute inset-x-2 bottom-2 rounded-lg bg-white/95 p-2 text-[8px] shadow-sm">
            <p className="font-semibold">Order ahead</p>
            <p className="text-[#6d5a4b]">Ready in 10 min · pickup at the bar</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------- rows */

export type SlideDef = { id: string; page: string; site: string; url: string; Page: () => ReactNode };

/** Each row shows all five kinds of page, in a different order, so neighbours never repeat. */
export const ROW_A: SlideDef[] = [
  { id: "home-lagoon", page: "Your business", site: "Lagoon Stays", url: "lagoonstays.lk", Page: HomeLagoon },
  { id: "services-brillia", page: "Your services", site: "Brillia", url: "brillia.co/services", Page: ServicesBrillia },
  { id: "pricing-pour", page: "Your pricing", site: "Pour House", url: "pourhouse.lk/beans", Page: PricingPour },
  { id: "about-clay", page: "Who are you?", site: "Kandy Clay", url: "kandyclay.com/studio", Page: AboutClay },
  { id: "contact-rice", page: "Your contact details", site: "Rice & Curry Co.", url: "riceandcurry.co/contact", Page: ContactRice },
];

export const ROW_B: SlideDef[] = [
  { id: "about-brillia", page: "Who are you?", site: "Brillia", url: "brillia.co/about", Page: AboutBrillia },
  { id: "home-stride", page: "Your product", site: "Stride", url: "stride.run", Page: HomeStride },
  { id: "services-clay", page: "Your services", site: "Kandy Clay", url: "kandyclay.com/services", Page: ServicesClay },
  { id: "pricing-lagoon", page: "Your pricing", site: "Lagoon Stays", url: "lagoonstays.lk/rates", Page: PricingLagoon },
  { id: "contact-pour", page: "Your contact details", site: "Pour House", url: "pourhouse.lk/visit", Page: ContactPour },
];