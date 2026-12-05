import Image from "next/image";

import { IMG } from "@/lib/assets";

export function Testimonials() {
  return (
    <section id="stories" className="px-3 pt-14 sm:px-5 sm:pt-24">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-sky py-14 sm:py-20">
        <Image
          src={IMG.sky}
          alt=""
          fill
          sizes="(min-width: 1400px) 1400px, 100vw"
          className="pointer-events-none rotate-180 object-cover"
        />
        <div className="relative mx-auto max-w-[1200px]">
          <div className="px-5 text-center sm:px-8">
            <h2 className="text-[34px] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
              Don’t take our word for it.
            </h2>
            <p className="mx-auto mt-4 max-w-[30rem] text-[17px] leading-relaxed text-ink-2">
              A few notes from the people whose websites we’ve built and still
              look after.
            </p>
          </div>

          <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-2 [scrollbar-width:none] sm:px-8 md:mt-14 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {NOTES.map((n) => (
              <li
                key={n.name}
                className={`flex w-[84%] shrink-0 snap-center flex-col rounded-[1.25rem] bg-paper p-6 shadow-[0_24px_40px_-24px_rgba(15,20,25,0.35)] sm:p-7 md:w-auto ${n.tilt}`}
              >
                <p className="font-hand text-[30px] font-bold leading-[1.05] text-ink">
                  “{n.hook}”
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-ink-2">
                  {n.quote}
                </p>
                <div className="mt-auto flex items-center gap-3 border-t border-dashed border-line pt-5">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full text-[15px] font-semibold ${n.avatar}`}
                  >
                    {n.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold">
                      {n.name}
                    </span>
                    <span className="block text-[14px] text-ink-3">
                      {n.role}
                    </span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const NOTES = [
  {
    hook: "Super reliable, super fast.",
    quote:
      "They deliver all kinds of work quickly, and the quality is always there. We stopped worrying about the website the week it launched.",
    name: "Arthur Owens",
    role: "Founder, Brillia",
    avatar: "bg-tang-soft text-tang-2",
    tilt: "md:-rotate-2 md:mt-6",
  },
  {
    hook: "Our bookings doubled.",
    quote:
      "Bookings doubled in the first two months. Guests finally understand what we offer before they call us.",
    name: "Nadia Fonseka",
    role: "Owner, Lagoon Stays",
    avatar: "bg-mint text-grass",
    tilt: "md:rotate-1",
  },
  {
    hook: "No surprises at launch.",
    quote:
      "We saw every page before it was built, then tried the real site on our own phones. Launch day was the calmest day of the project.",
    name: "Ravi Perera",
    role: "Director, Pour House",
    avatar: "bg-butter text-[#8a6400]",
    tilt: "md:-rotate-1 md:mt-3",
  },
];
