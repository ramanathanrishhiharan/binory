// 'use client'

// import { createContext, Fragment, useContext, type ReactNode } from 'react'
// import Image from 'next/image'

// import { WORK_IMG } from '@/lib/assets'
// import type { ClientId, PointId } from '@/lib/work'

// const SIZES = '(min-width: 1024px) 760px, 100vw'

// const Ctx = createContext<{ active: PointId; label: string }>({ active: 'do', label: '' })

// /**
//  * A full client homepage in miniature. Sizes are in container units (cqw) so the whole page
//  * scales with its frame and reads the same at phone and desktop widths.
//  */
// export function SiteMock({ kind, active, label }: { kind: ClientId; active: PointId; label: string }) {
//   return (
//     <Ctx.Provider value={{ active, label }}>
//       <div className="@container absolute inset-0 overflow-hidden">{SITES[kind]}</div>
//     </Ctx.Provider>
//   )
// }

// /** One part of the page a visitor learns from. The active one is ringed and tagged; the rest step back. */
// function Region({ id, className = '', children }: { id: PointId; className?: string; children: ReactNode }) {
//   const { active, label } = useContext(Ctx)
//   const on = active === id
//   return (
//     <div className={`absolute ${className}`}>
//       <div
//         className={`relative h-full w-full rounded-[1.2cqw] transition-[opacity,box-shadow] duration-200 ease-out ${
//           on ? 'opacity-100 shadow-[0_0_0_0.35cqw_var(--color-tang)]' : 'opacity-35'
//         }`}
//       >
//         {children}
//         {/* The tag is too small to read on phones; the list under the mock-up says the same thing there. */}
//         <span
//           className={`pointer-events-none absolute -top-[1.2cqw] left-[1.2cqw] -translate-y-full whitespace-nowrap rounded-full bg-tang px-[1.2cqw] py-[0.45cqw] text-[1.55cqw] font-semibold text-white transition-[opacity,transform] duration-200 ease-out @max-sm:hidden ${
//             on ? 'opacity-100' : 'translate-y-[-80%] opacity-0'
//           }`}
//         >
//           {label}
//         </span>
//       </div>
//     </div>
//   )
// }

// function Nav({ name, light = false, links }: { name: string; light?: boolean; links: string[] }) {
//   return (
//     <div
//       className={`absolute inset-x-0 top-0 z-10 flex items-center justify-between px-[3cqw] py-[2.2cqw] ${
//         light ? 'text-white' : 'text-ink'
//       }`}
//     >
//       <span className="text-[2.4cqw] font-semibold tracking-tight">{name}</span>
//       <span className="flex gap-[2.6cqw] text-[1.6cqw] opacity-75">
//         {links.map((l) => (
//           <span key={l}>{l}</span>
//         ))}
//       </span>
//     </div>
//   )
// }

// const SITES: Record<ClientId, ReactNode> = {
//   lagoon: (
//     <div className="absolute inset-0">
//       <Image src={WORK_IMG.villa} alt="" fill sizes={SIZES} className="object-cover" />
//       <div className="absolute inset-0 bg-[#0b1a26]/50" />
//       <Nav name="Lagoon Stays" light links={['Villas', 'Experiences', 'Journal']} />

//       <Region id="do" className="left-[3cqw] top-[16%] w-[52%] p-[1.4cqw] text-white">
//         <p className="text-[1.6cqw] font-medium uppercase tracking-wider opacity-80">Mirissa · 4 private villas</p>
//         <p className="mt-[0.8cqw] text-[5.6cqw] font-semibold leading-[1.02] tracking-[-0.03em]">
//           Wake up to the Indian Ocean.
//         </p>
//       </Region>

//       <Region id="how" className="left-[3cqw] top-[50%] w-[52%] p-[1.4cqw]">
//         <div className="flex flex-wrap gap-[1cqw] text-[1.6cqw] text-white">
//           {['Private chef', 'Airport pickup', 'Free cancellation · 7 days'].map((t) => (
//             <span key={t} className="rounded-full bg-white/15 px-[1.4cqw] py-[0.6cqw] ring-1 ring-white/25">
//               {t}
//             </span>
//           ))}
//         </div>
//       </Region>

//       <Region id="made" className="right-[3cqw] top-[14%] w-[30%] p-[1cqw]">
//         <div className="flex flex-col gap-[1cqw]">
//           {[
//             ['Villa Kai', '2 bed · pool', '20% 50%'],
//             ['Villa Mora', '3 bed · garden', '85% 60%'],
//             ['Villa Sol', '1 bed · ocean', '50% 90%'],
//           ].map(([n, d, pos]) => (
//             <div key={n} className="flex items-center gap-[1.2cqw] rounded-[1cqw] bg-white p-[0.8cqw] text-ink">
//               <span className="relative block h-[6cqw] w-[8cqw] shrink-0 overflow-hidden rounded-[0.6cqw]">
//                 <Image
//                   src={WORK_IMG.villa}
//                   alt=""
//                   fill
//                   sizes="160px"
//                   className="object-cover"
//                   style={{ objectPosition: pos }}
//                 />
//               </span>
//               <span className="leading-tight">
//                 <span className="block text-[1.7cqw] font-semibold">{n}</span>
//                 <span className="text-[1.4cqw] text-ink-3">{d}</span>
//               </span>
//             </div>
//           ))}
//         </div>
//       </Region>

//       <Region id="contact" className="bottom-[6%] left-[3cqw] w-[60%] p-[1cqw]">
//         <div className="flex items-center gap-[1cqw] rounded-full bg-white p-[0.7cqw] pl-[2cqw] text-[1.7cqw] text-ink">
//           <span className="flex-1 truncate">12 – 16 Aug · 2 guests</span>
//           <span className="rounded-full bg-sun px-[2cqw] py-[1cqw] font-semibold">Check dates</span>
//         </div>
//       </Region>
//     </div>
//   ),

//   kandy: (
//     <div className="absolute inset-0 grid grid-cols-[1.15fr_1fr] bg-[#f4ede3]">
//       <Nav name="Kandy Clay" links={['Shop', 'Studio', 'Cart · 2']} />
//       <div />
//       <div className="relative">
//         <Image src={WORK_IMG.ceramics} alt="" fill sizes={SIZES} className="object-cover" />
//       </div>

//       <Region id="do" className="left-[3cqw] top-[15%] w-[48%] p-[1.4cqw] text-[#3b2a1f]">
//         <p className="font-serif text-[6.4cqw] italic leading-[0.98]">Made slowly, by hand.</p>
//         <p className="mt-[1cqw] text-[1.7cqw] leading-snug text-[#6d5a4b]">Small-batch stoneware from our Kandy studio.</p>
//       </Region>

//       <Region id="how" className="left-[3cqw] top-[45%] w-[48%] p-[1.2cqw]">
//         <div className="flex items-center gap-[1cqw] text-[1.6cqw] font-medium text-[#3b2a1f]">
//           {['Thrown', 'Glazed', 'Fired'].map((s, i) => (
//             <Fragment key={s}>
//               {i > 0 && <span className="h-px flex-1 bg-[#c8b49c]" />}
//               <span className="rounded-full bg-white px-[1.4cqw] py-[0.6cqw]">{s}</span>
//             </Fragment>
//           ))}
//         </div>
//         <p className="mt-[1cqw] text-[1.4cqw] text-[#6d5a4b]">Ships island-wide in 3 days</p>
//       </Region>

//       <Region id="made" className="left-[3cqw] top-[63%] w-[48%] p-[1cqw]">
//         <div className="grid grid-cols-3 gap-[1cqw]">
//           {[
//             ['Tea bowl', '3,200', '#c8794f'],
//             ['Jug', '5,800', '#d9c7a8'],
//             ['Plate', '2,900', '#8a9a7b'],
//           ].map(([n, p, c]) => (
//             <div key={n}>
//               <div className="aspect-square rounded-[0.8cqw]" style={{ background: c }} />
//               <p className="mt-[0.5cqw] text-[1.4cqw] font-semibold text-[#3b2a1f]">{n}</p>
//               <p className="text-[1.3cqw] text-[#6d5a4b]">LKR {p}</p>
//             </div>
//           ))}
//         </div>
//       </Region>

//       <Region id="contact" className="bottom-[5%] right-[3cqw] w-[40%] p-[1cqw]">
//         <div className="rounded-[1.2cqw] bg-white p-[1.6cqw] text-[#3b2a1f]">
//           <p className="text-[1.7cqw] font-semibold">Visit the studio</p>
//           <p className="text-[1.4cqw] text-[#6d5a4b]">Sat & Sun · 10am – 4pm</p>
//           <span className="mt-[1cqw] inline-block rounded-full bg-[#25d366] px-[1.6cqw] py-[0.7cqw] text-[1.5cqw] font-semibold text-white">
//             WhatsApp us
//           </span>
//         </div>
//       </Region>
//     </div>
//   ),

//   brillia: (
//     <div className="absolute inset-0 bg-[#18324a]">
//       <div className="absolute inset-y-0 right-0 h-full w-[46%]">
//         <Image src={WORK_IMG.portrait} alt="" fill sizes={SIZES} className="object-cover object-top" />
//       </div>
//       <Nav name="Brillia" light links={['Method', 'Results', 'About']} />

//       <Region id="do" className="left-[3cqw] top-[14%] w-[50%] p-[1.4cqw] text-white">
//         <p className="text-[1.6cqw] font-medium text-[#d7f56b]">● Strategy studio</p>
//         <p className="mt-[0.8cqw] text-[5.4cqw] font-semibold leading-[1.04] tracking-[-0.03em]">
//           Growth plans that{' '}
//           <span className="rounded-[0.6cqw] bg-[#d7f56b] px-[0.8cqw] italic text-[#18324a]">ship.</span>
//         </p>
//       </Region>

//       <Region id="how" className="left-[3cqw] top-[44%] w-[50%] p-[1.2cqw]">
//         <div className="grid grid-cols-3 gap-[1cqw] text-white">
//           {[
//             ['Week 1', 'Audit'],
//             ['Week 2', 'Plan'],
//             ['Week 3–4', 'Ship'],
//           ].map(([w, s]) => (
//             <div key={s} className="rounded-[0.8cqw] bg-white/10 p-[1.2cqw]">
//               <p className="text-[1.3cqw] text-white/60">{w}</p>
//               <p className="text-[2cqw] font-semibold">{s}</p>
//             </div>
//           ))}
//         </div>
//       </Region>

//       <Region id="made" className="left-[3cqw] top-[66%] w-[50%] p-[1.2cqw]">
//         <div className="flex gap-[3cqw] text-white">
//           {[
//             ['+41%', 'online sales · Ceylon Leaf'],
//             ['3.2×', 'leads · Harbour Dental'],
//           ].map(([n, l]) => (
//             <div key={n}>
//               <p className="text-[3.6cqw] font-semibold leading-none text-[#d7f56b]">{n}</p>
//               <p className="mt-[0.5cqw] text-[1.4cqw] text-white/70">{l}</p>
//             </div>
//           ))}
//         </div>
//       </Region>

//       <Region id="contact" className="bottom-[5%] right-[3cqw] w-[38%] p-[1cqw]">
//         <div className="rounded-[1.2cqw] bg-white p-[1.6cqw] text-[#18324a]">
//           <p className="text-[1.4cqw] text-ink-3">Free 20-min call</p>
//           <p className="text-[1.9cqw] font-semibold">Thu 14 Aug · 10:30</p>
//           <span className="mt-[1cqw] block rounded-full bg-[#d7f56b] py-[0.8cqw] text-center text-[1.6cqw] font-semibold">
//             Book this slot →
//           </span>
//         </div>
//       </Region>
//     </div>
//   ),

//   pourhouse: (
//     <div className="absolute inset-0 bg-[#fbf7f1]">
//       <div className="absolute inset-x-0 top-0 h-[56%]">
//         <Image src={WORK_IMG.cafe} alt="" fill sizes={SIZES} className="object-cover" />
//         <div className="absolute inset-0 bg-[#1d140e]/45" />
//       </div>
//       <Nav name="Pour House" light links={['Menu', 'Beans', 'Visit']} />

//       <Region id="do" className="left-[3cqw] top-[18%] w-[56%] p-[1.4cqw] text-white">
//         <p className="text-[5.6cqw] font-semibold leading-[1.02] tracking-[-0.03em]">Good coffee, Colombo 07.</p>
//       </Region>

//       <Region id="how" className="left-[3cqw] top-[40%] w-[56%] p-[1.2cqw]">
//         <p className="inline-flex items-center gap-[1cqw] rounded-full bg-white/15 px-[1.6cqw] py-[0.7cqw] text-[1.6cqw] text-white ring-1 ring-white/25">
//           Single-origin, Nuwara Eliya · roasted every Monday
//         </p>
//       </Region>

//       <Region id="made" className="left-[3cqw] top-[62%] w-[60%] p-[1cqw]">
//         <div className="grid grid-cols-3 gap-[1.2cqw]">
//           {[
//             ['Flat white', '850'],
//             ['Iced latte', '950'],
//             ['Cardamom bun', '650'],
//           ].map(([n, p]) => (
//             <div key={n} className="rounded-[1cqw] bg-white p-[1.4cqw] ring-1 ring-[#eadfd1]">
//               <p className="text-[1.7cqw] font-semibold text-[#3a2a1e]">{n}</p>
//               <p className="mt-[2cqw] text-[1.5cqw] text-[#8c7563]">LKR {p}</p>
//             </div>
//           ))}
//         </div>
//       </Region>

//       <Region id="contact" className="bottom-[8%] right-[3cqw] w-[30%] p-[1cqw]">
//         <div className="rounded-[1.2cqw] bg-[#3a2a1e] p-[1.6cqw] text-white">
//           <p className="text-[1.9cqw] font-semibold">Order ahead</p>
//           <p className="text-[1.4cqw] text-white/70">Ready in 8 min · 42 Ward Pl</p>
//           <span className="mt-[1cqw] block rounded-full bg-sun py-[0.8cqw] text-center text-[1.6cqw] font-semibold text-ink">
//             Start order
//           </span>
//         </div>
//       </Region>
//     </div>
//   ),
// }
