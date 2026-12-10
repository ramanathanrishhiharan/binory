import { Check, ShieldCheck, Sparkles } from 'lucide-react'

import { ButtonLink } from '@/components/ui/Button'
import { MiniSite } from '@/components/ui/MiniSite'
import { ServiceTile } from '@/components/ui/ServiceTile'

export function Services() {
  return (
    <section id="services" className="bg-[#f5f5f7] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-[30ch] text-[30px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[34px]">
            What can we help you with?
          </h2>
          <ButtonLink href="#contact" arrow className="w-fit">
            Visit services
          </ButtonLink>
        </div>

        <div className="mt-8 grid gap-3 lg:grid-cols-12">
          {/* Websites — the core offer, so it gets the widest tile */}
          <ServiceTile
            className="bg-mint lg:col-span-7"
            title="Websites & E-commerce"
            body="One site where people explore your services, see your work and get in touch — or buy straight from you."
            tags={['Company websites', 'Landing pages', 'Online stores']}
          >
            <div className="relative mt-4 sm:h-[170px]">
              <MiniSite kind="ceramics" className="relative w-full sm:absolute sm:left-0 sm:top-0 sm:w-[52%] sm:-rotate-2" />
              <MiniSite kind="founder" className="absolute right-0 top-6 hidden w-[44%] rotate-2 sm:block" />
            </div>
          </ServiceTile>

          <ServiceTile
            className="bg-sky lg:col-span-5"
            title="Custom software & apps"
            body="Tell us how your business works. We build dashboards, internal tools and apps that make everyday tasks easier."
            tags={['Dashboards', 'Portals', 'Mobile apps']}
          >
            <div className="mt-4 rounded-xl bg-paper p-3 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-[12px] text-ink-3">Monthly sales</p>
                <span className="rounded-full bg-mint px-2 py-0.5 text-[11px] font-semibold text-grass">+18%</span>
              </div>
              <p className="mt-0.5 text-[20px] font-semibold tracking-tight">LKR 842k</p>
              <div className="mt-2 flex h-12 items-end gap-1">
                {[38, 52, 44, 60, 48, 70, 58, 66, 84, 100].map((h, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded ${i === 9 ? 'bg-ink' : 'bg-sky-2'}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </ServiceTile>

          <ServiceTile
            className="bg-butter lg:col-span-5"
            title="Hosting & Website Care"
            body="Once your website is live, we keep it fast, secure and up to date so you never have to think about it."
            tags={['Hosting', 'Updates', 'Support']}
          >
            <div className="mt-4 rounded-xl bg-paper p-3 shadow-sm">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-medium text-ink">yourbusiness.lk</span>
                <span className="text-ink-3">99.98% · 90 days</span>
              </div>
              <div className="mt-2 flex h-5 gap-[2px]">
                {Array.from({ length: 36 }).map((_, i) => (
                  <span key={i} className={`flex-1 rounded-[2px] ${i === 22 ? 'bg-sun' : 'bg-grass'}`} />
                ))}
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-[12px] text-ink-2">
                <ShieldCheck className="size-3.5 text-grass" />
                Security update installed · 2h ago
              </p>
            </div>
          </ServiceTile>

          <ServiceTile
            className="bg-peach lg:col-span-7"
            title="AI & Automation"
            body="Give your team more time back by automating routine work, from answering common customer questions to processing data."
            tags={['Customer assistants', 'Document processing', 'Workflows']}
          >
            <div className="mt-4 grid gap-2 sm:grid-cols-[1.4fr_1fr]">
              <div className="rounded-xl bg-paper p-3 text-[12px] shadow-sm">
                <p className="w-fit max-w-[90%] rounded-xl rounded-bl-md bg-cloud px-2.5 py-1.5 text-ink-2">
                  Do you deliver to Kandy this weekend?
                </p>
                <p className="ml-auto mt-1.5 w-fit max-w-[90%] rounded-xl rounded-br-md bg-ink px-2.5 py-1.5 text-white">
                  Yes — order by Friday 4pm and it arrives Saturday.
                </p>
                <p className="mt-1.5 flex items-center gap-1 text-[11px] text-ink-3">
                  <Sparkles className="size-3 text-tang" /> Answered by your assistant
                </p>
              </div>
              <div className="flex flex-col justify-between rounded-xl bg-paper p-3 shadow-sm">
                <p className="text-[12px] text-ink-3">Enquiries handled this month</p>
                <div>
                  <p className="text-[26px] font-semibold leading-none tracking-tight">1,284</p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-grass">
                    <Check className="size-3" strokeWidth={3} /> 0 left waiting
                  </p>
                </div>
              </div>
            </div>
          </ServiceTile>
        </div>
      </div>
    </section>
  )
}