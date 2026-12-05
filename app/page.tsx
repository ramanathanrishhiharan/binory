import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Statement } from '@/components/sections/Statement'
import { Services } from '@/components/sections/Services'
import { Process } from '@/components/sections/Process'
import { Work } from '@/components/sections/Work'
import { Testimonials } from '@/components/sections/Testimonials'
import { Cta } from '@/components/sections/Cta'
import { siteConfig } from '@/lib/site'

export default function HomePage() {
  const { ctaLabel, hero } = siteConfig
  return (
    <div className="min-w-0 overflow-x-clip bg-paper font-sans text-ink">
      <Nav ctaLabel={ctaLabel} />
      <main>
        <Hero headline={hero.headline} highlight={hero.highlight} ctaLabel={ctaLabel} />
        <Statement />
        <Services />
        <Process />
        <Work ctaLabel={ctaLabel} />
        <Testimonials />
        <Cta ctaLabel={ctaLabel} />
      </main>
      <Footer />
    </div>
  )
}
