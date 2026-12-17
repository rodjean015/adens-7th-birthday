"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { party, type Wish } from "../_lib/party";
import { SectionHeading } from "./SectionHeading";
import { WishIcon } from "./wishIcons";

const ACCENT: Record<Wish["accent"], string> = {
  brick: "bg-brick",
  sky: "bg-sky",
  grass: "bg-grass",
  gold: "bg-gold",
  grape: "bg-grape",
};

/** A car seen from above, pointing down the road. */
function TopDownCar() {
  return (
    <svg viewBox="0 0 40 64" className="w-7 sm:w-9" aria-hidden>
      <g stroke="#191b24" strokeWidth="3" strokeLinejoin="round">
        <rect x="4" y="3" width="32" height="58" rx="10" fill="#e8392e" />
        <rect x="9" y="38" width="22" height="12" rx="3" fill="#bfe6ff" />
        <rect x="9" y="14" width="22" height="9" rx="3" fill="#bfe6ff" />
      </g>
      <rect x="8" y="55" width="7" height="4" rx="2" fill="#ffe58a" />
      <rect x="25" y="55" width="7" height="4" rx="2" fill="#ffe58a" />
    </svg>
  );
}

/**
 * The birthday wishlist as toy shops along a road. A car drives
 * down the road in step with the scroll position, "shopping" as it goes.
 */
export function Wishlist() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".reveal-heading", {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: ".reveal-heading", start: "top 85%" },
        });

        const road = scope.current!.querySelector<HTMLElement>(".tour-road")!;
        const car = scope.current!.querySelector<HTMLElement>(".tour-car")!;
        gsap.to(car, {
          y: () => road.offsetHeight - car.offsetHeight,
          ease: "none",
          scrollTrigger: {
            trigger: road,
            start: "top 60%",
            end: "bottom 60%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        gsap.utils.toArray<HTMLElement>(".tour-stop").forEach((stop, i) => {
          gsap
            .timeline({ scrollTrigger: { trigger: stop, start: "top 75%" } })
            .from(stop.querySelector(".tour-marker"), { scale: 0, rotation: -90, duration: 0.5, ease: "back.out(2.5)" })
            .from(
              stop.querySelector(".tour-card"),
              { x: i % 2 ? 80 : -80, opacity: 0, duration: 0.7, ease: "power3.out" },
              "-=0.25",
            )
            .from(
              stop.querySelector(".wish-icon"),
              { scale: 0, rotation: -25, duration: 0.6, ease: "back.out(3)" },
              "-=0.35",
            );
        });

        // Each toy bobs on its shelf.
        gsap.utils.toArray<HTMLElement>(".wish-icon").forEach((icon, i) => {
          gsap.to(icon, { y: -6, rotation: i % 2 ? 4 : -4, duration: 1.3 + i * 0.15, ease: "sine.inOut", yoyo: true, repeat: -1 });
        });
      });
    },
    { scope },
  );

  return (
    <section id="wishlist" ref={scope} className="town-grass scroll-mt-24 overflow-hidden border-y-[3px] border-ink px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Town toy shops"
          title={`${party.celebrant}'s Wishlist`}
          subtitle={`Not sure what to bring? Here's ${party.celebrant}'s shopping route. Your presence is the best gift!`}
          tone="inverse"
        />

        <div className="relative">
          {/* The road: down the left on phones, down the middle on desktop */}
          <div
            className="tour-road absolute inset-y-0 left-5 w-10 -translate-x-1/2 border-x-[3px] border-ink bg-[#3d4250] sm:left-6 sm:w-14 md:left-1/2"
            aria-hidden
          >
            <div className="mx-auto h-full w-1 bg-[repeating-linear-gradient(180deg,#ffd23f_0_28px,transparent_28px_56px)] sm:w-1.5" />
          </div>
          <div className="tour-car absolute top-0 left-5 z-10 -translate-x-1/2 sm:left-6 md:left-1/2" aria-hidden>
            <TopDownCar />
          </div>

          <ol className="relative flex flex-col gap-6 py-5 sm:gap-10 sm:py-6">
            {party.wishlist.map((wish, i) => {
              const right = i % 2 === 1;
              return (
                <li
                  key={wish.item}
                  className={`tour-stop relative pl-12 sm:pl-16 md:w-1/2 ${right ? "md:ml-auto md:pl-14" : "md:pr-14 md:pl-0"}`}
                >
                  {/* Numbered shop marker on the road */}
                  <span
                    className={`tour-marker absolute top-3 left-5 z-20 flex size-9 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-ink font-display text-lg text-white shadow-[0_3px_0_0_var(--color-ink)] sm:top-5 sm:left-6 sm:size-11 sm:text-xl ${ACCENT[wish.accent]} ${
                      right ? "md:left-0" : "md:right-0 md:left-auto md:translate-x-1/2"
                    }`}
                  >
                    {i + 1}
                  </span>

                  <article className="tour-card block-card overflow-hidden">
                    {/* Shop sign */}
                    <p
                      className={`border-b-[3px] border-ink px-4 py-2 text-[11px] font-extrabold tracking-[0.14em] uppercase sm:px-5 sm:text-xs sm:tracking-[0.2em] ${ACCENT[wish.accent]} ${
                        wish.accent === "gold" ? "text-ink" : "text-white"
                      }`}
                    >
                      Shop {i + 1} · {wish.shop}
                    </p>
                    {/* Phones: icon beside the name, description full width below */}
                    <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 p-4 sm:flex sm:gap-5 sm:p-5">
                      <div className="wish-icon flex size-12 shrink-0 items-center justify-center rounded-xl border-[3px] border-ink bg-cloud p-1.5 sm:size-20 sm:rounded-2xl sm:p-2.5">
                        <WishIcon icon={wish.icon} />
                      </div>
                      <div className="contents sm:block">
                        <h3 className="font-display text-xl leading-tight sm:text-2xl">{wish.item}</h3>
                        <p className="col-span-2 text-[15px] text-ink/70 sm:mt-1 sm:text-base">{wish.description}</p>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
