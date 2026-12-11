import Link from 'next/link'

import { ButtonLink } from '@/components/ui/Button'
import { AutomationMockup, DashboardMockup, StoreMockup, UptimeMockup } from '@/components/ui/ServiceMockups'
import { cn } from '@/lib/utils'

const SERVICES = [
  {
    id: 'web',
    span: 'xl:col-span-7',
    layout: 'xl:grid xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-x-4',
    // the text runs over the empty top part of the preview, so it can be wider without shrinking the preview
    textX: 'xl:relative xl:z-10 xl:col-span-2 xl:col-start-1 xl:row-start-1 xl:max-w-[22rem] xl:self-start xl:pr-0',
    mockX: 'xl:col-start-2 xl:row-start-1 xl:self-center xl:pt-0 xl:pr-5',
    box: 'h-[216px] w-[252px] xl:h-[300px] xl:w-[350px]',
    scale: 'scale-90 xl:scale-[1.25]',
    num: '01',
    href: '#contact', // point each card at its own page if you add one, e.g. '/services/web'
    title: 'Websites & E‑Commerce',
    points: [
      'Give customers a place to explore your services, see your work or shop online',
      'We build company websites, landing pages and online stores',
    ],
    tags: ['Custom E-commerce', 'Brand Sites', 'Interactive Portfolios'],
    tone: 'bg-[#eef6f1] border-[#c9e2d4] hover:border-[#2f7a55]/40',
    accent: 'text-[#2f7a55]',
    Mockup: StoreMockup,
  },
  {
    id: 'software',
    span: 'xl:col-span-5',
    layout: 'xl:flex xl:flex-col',
    textX: 'xl:self-stretch xl:pb-2',
    mockX: 'xl:self-center xl:justify-center xl:pt-0 xl:pr-0',
    box: 'h-[216px] w-[252px] xl:h-[196px] xl:w-[228px]',
    scale: 'scale-90 xl:scale-[0.81]',
    num: '02',
    href: '#contact',
    title: 'Custom Software & Apps',
    points: [
      'Tell us how your business works',
      'We build dashboards, customer portals and apps that make everyday tasks easier for your team and your customers',
    ],
    tags: ['Internal Portals', 'Interactive Dashboards', 'Mobile Apps'],
    tone: 'bg-[#eef3fb] border-[#c8d7ef] hover:border-[#3a62b0]/40',
    accent: 'text-[#3a62b0]',
    Mockup: DashboardMockup,
  },
  {
    id: 'care',
    span: 'xl:col-span-5',
    layout: 'xl:flex xl:flex-col',
    textX: 'xl:self-stretch xl:pb-2',
    mockX: 'xl:self-center xl:justify-center xl:pt-0 xl:pr-0',
    box: 'h-[216px] w-[252px] xl:h-[196px] xl:w-[228px]',
    scale: 'scale-90 xl:scale-[0.81]',
    num: '03',
    href: '#contact',
    title: 'Hosting & Website Care',
    body: 'Once your website is live, our team can host it, keep it up to date and help when something needs fixing.',
    tags: ['99.98% SLA', 'Daily Backups', 'Tech Support'],
    tone: 'bg-[#fbf5ea] border-[#ecdcbf] hover:border-[#a26a1c]/40',
    accent: 'text-[#a26a1c]',
    Mockup: UptimeMockup,
  },
  {
    id: 'ai',
    span: 'xl:col-span-7',
    layout: 'xl:grid xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-x-4',
    // same idea as card 01: the text spans both columns, stopping short of the chat preview's avatar (see left-12 in AutomationMockup)
    textX: 'xl:relative xl:z-10 xl:col-span-2 xl:col-start-1 xl:row-start-1 xl:max-w-[19rem] xl:self-start xl:pr-0',
    mockX: 'xl:col-start-2 xl:row-start-1 xl:self-center xl:pt-0 xl:pr-5',
    box: 'h-[216px] w-[252px] xl:h-[300px] xl:w-[350px]',
    scale: 'scale-90 xl:scale-[1.25]',
    num: '04',
    href: '#contact',
    title: 'AI & Automation',
    body: 'Give your team more time by automating routine tasks, from answering common customer questions to processing documents.',
    tags: ['AI Assistants', 'Automated Workflows', 'Integration'],
    tone: 'bg-[#fbf0f1] border-[#efd0d5] hover:border-[#b04a5a]/40',
    accent: 'text-[#b04a5a]',
    Mockup: AutomationMockup,
  },
]

export function Services() {
  return (
    <section id="services" className="bg-[#f5f5f7] px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2 className="mt-3 max-w-[30ch] text-[34px] font-medium leading-[1.12] tracking-[-0.03em] lg:text-[36px]">
              What can we help you with?
            </h2>
          </div>
          <ButtonLink href="#contact" arrow className="w-fit">
            Visit our services
          </ButtonLink>
        </div>

        {/* phones: stacked · 640–1279px: one card per row, text left / preview right · 1280px+: 7/5/5/7 bento */}
        <div className="mt-8 grid grid-cols-1 gap-3 xl:grid-cols-12">
          {SERVICES.map(({ Mockup, ...s }) => (
            <Link
              key={s.id}
              href={s.href}
              className={cn(
                'group relative flex min-w-0 flex-col overflow-hidden rounded-[1.25rem] border transition-colors duration-200 ease-out',
                'sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-6',
                s.layout,
                s.span,
                s.tone,
              )}
            >
              <div className={cn('flex min-w-0 flex-col p-5 pb-0 sm:self-center sm:p-5', s.textX)}>
                <span className={cn('text-[13px] font-medium tabular-nums', s.accent)}>{s.num} /</span>
                <h3 className="mt-2.5 text-[18px] font-semibold tracking-tight">{s.title}</h3>
                {s.points ? (
                  <ul className="mt-1.5 max-w-[30rem] space-y-1 text-[16px] leading-snug text-ink-2">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1.5 max-w-[30rem] text-[16px] leading-snug text-ink-2">{s.body}</p>
                )}
                <ul className="flex flex-wrap gap-1.5 pt-3">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-0.5 text-[12px] font-medium whitespace-nowrap text-ink-2"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              {/* The preview always sits flush with the card's bottom edge, so there's never a gap under it */}
              <div className={cn('flex justify-center pt-4 sm:self-end sm:justify-end sm:pt-5 sm:pr-5', s.mockX)}>
                <div className={cn('relative shrink-0', s.box)}>
                  <div className={cn('absolute top-0 left-0 origin-top-left', s.scale)}>
                    <Mockup />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}