import { ArrowUpRight } from "lucide-react";

import { FooterColumn } from "@/components/ui/FooterColumn";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/site";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="px-3 pb-3 pt-14 sm:px-5 sm:pb-5 sm:pt-24">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-[1.5rem] bg-[#f5f5f7] px-5 pt-10 sm:rounded-[2rem] sm:px-10 sm:pt-14">
        <div className="mx-auto max-w-[1100px]">
          {/* Link columns: 2-up on phones and tablets, 4-up on desktop */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            <div className="col-span-2 lg:col-span-1">
              <Logo className="h-10 sm:h-11" />
              <p className="mt-4 max-w-[24rem] text-[15px] leading-relaxed text-ink-2">
                Binory is a technology company based in Sri Lanka. Our in-house
                team builds websites that help customers understand you — and
                software and AI that keep your business running.
              </p>
            </div>

            <FooterColumn
              title="Services"
              links={[
                "Websites & E-commerce",
                "Custom Software & Apps",
                "Hosting & Website Care",
                "AI & Automation",
              ]}
            />

            <FooterColumn
              title="Company"
              links={["About Binory", "Our Work", "Client Stories", "FAQ"]}
            />

            <div className="col-span-2 lg:col-span-1">
              <p className="text-[13px] font-medium text-ink-3">Say hello</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-3 block w-fit text-[17px] font-semibold tracking-tight text-ink underline decoration-tang decoration-2 underline-offset-4 transition-colors duration-150 hover:text-tang"
              >
                {siteConfig.email}
              </a>
              <p className="mt-2 text-[15px] text-ink-2">Colombo, Sri Lanka</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                {["LinkedIn", "Instagram", "Behance"].map((s) => (
                  <li key={s}>
                    <a
                      href="#"
                      className="group inline-flex items-center gap-0.5 text-[14px] font-medium text-ink-2 transition-colors duration-150 hover:text-ink"
                    >
                      {s}
                      <ArrowUpRight className="size-3.5 text-ink-3 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-center text-[13px] text-ink-3 sm:mt-12 sm:flex-row sm:text-left">
            <span>© 2025 Binory (Pvt) Ltd. All rights reserved.</span>
            <span className="flex gap-5">
              <a
                href="#"
                className="transition-colors duration-150 hover:text-ink"
              >
                Privacy
              </a>
              <a
                href="#"
                className="transition-colors duration-150 hover:text-ink"
              >
                Terms
              </a>
              <a
                href="#top"
                className="font-medium text-ink transition-colors duration-150 hover:text-tang"
              >
                Back to top ↑
              </a>
            </span>
          </div>
        </div>

        {/* Big logo at the bottom */}
        <div
          aria-hidden
          className="flex justify-center pb-5 pt-14 sm:pb-8 sm:pt-24"
        >
          <Image
            src="/logo.svg"
            alt=""
            width={349}
            height={117}
            draggable={false}
            className="h-auto w-[min(100%,1000px)] select-none"
          />
        </div>
      </div>
    </footer>
  );
}
