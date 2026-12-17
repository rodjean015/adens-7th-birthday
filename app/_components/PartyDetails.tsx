"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { party } from "../_lib/party";
import { SectionHeading } from "./SectionHeading";
import { CalendarIcon, ClockIcon, PinIcon, ShirtIcon } from "./icons";

type Detail = {
  icon: ReactNode;
  label: string;
  value: string;
  note?: ReactNode;
  /** Colour of the street-sign header. */
  accent: string;
};

const DETAILS: Detail[] = [
  { icon: <CalendarIcon />, label: "When", value: party.dateLabel, accent: "bg-brick" },
  { icon: <ClockIcon />, label: "Time", value: party.timeLabel, accent: "bg-[#1f6fd1]" },
  {
    icon: <PinIcon />,
    label: "Where",
    value: party.venue,
    note: (
      <a
        href={party.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-2 underline-offset-4 hover:text-sky"
      >
        {party.address}
      </a>
    ),
    accent: "bg-[#1f8f4e]",
  },
  { icon: <ShirtIcon />, label: "Dress code", value: party.dressCode, accent: "bg-grape" },
];

export function PartyDetails() {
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

        // Signs drop onto their posts one after another.
        const trigger = { trigger: ".detail-grid", start: "top 80%" };
        gsap.from(".detail-card", {
          y: -120,
          opacity: 0,
          rotation: (i) => (i % 2 ? 6 : -6),
          stagger: 0.12,
          duration: 0.9,
          ease: "bounce.out",
          scrollTrigger: trigger,
        });
        gsap.from(".detail-post", { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.12, duration: 0.4, scrollTrigger: trigger });

        // The map pin hops in place.
        gsap.to(".map-pin", { y: -12, duration: 0.6, ease: "power1.inOut", yoyo: true, repeat: -1 });
      });
    },
    { scope },
  );

  return (
    <section id="details" ref={scope} className="town-map relative mt-20 scroll-mt-24 border-y-[3px] border-ink px-6 py-24">
      {/* "You are here" pin */}
      <div className="map-pin absolute top-10 right-[8%] hidden text-brick md:block" aria-hidden>
        <svg width="56" height="72" viewBox="0 0 24 31">
          <path
            d="M12 30s-10-9.6-10-17a10 10 0 0 1 20 0c0 7.4-10 17-10 17Z"
            fill="currentColor"
            stroke="#191b24"
            strokeWidth="2"
          />
          <circle cx="12" cy="12" r="4" fill="#fff" stroke="#191b24" strokeWidth="2" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Town map"
          title="Party Details"
          subtitle="Everything you need to find your way to the party house."
        />

        <div className="detail-grid grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {DETAILS.map((d) => (
            <div key={d.label} className="flex flex-col items-center">
              <article className="detail-card block-card w-full overflow-hidden">
                {/* Street-sign header */}
                <header className={`flex items-center gap-3 border-b-[3px] border-ink px-5 py-3 text-white ${d.accent}`}>
                  {d.icon}
                  <h3 className="font-display text-xl tracking-wide">{d.label}</h3>
                </header>
                <div className="p-5">
                  <p className="font-display text-xl leading-snug">{d.value}</p>
                  {d.note && <p className="mt-2 text-sm font-semibold text-ink/70">{d.note}</p>}
                </div>
              </article>
              <span className="detail-post h-8 w-3 border-x-[3px] border-ink bg-[#c9ccd6]" aria-hidden />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
