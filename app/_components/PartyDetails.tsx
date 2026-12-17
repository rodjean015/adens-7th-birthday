"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { googleCalendarUrl, party } from "../_lib/party";
import { SectionHeading } from "./SectionHeading";
import { CalendarIcon, ClockIcon, PinIcon, ShirtIcon } from "./icons";

type Detail = {
  icon: ReactNode;
  label: string;
  value: string;
  note?: string;
  /** A handy follow-up, such as opening the map. */
  action?: { label: string; href: string };
  /** Colour of the street-sign header. */
  accent: string;
};

const DETAILS: Detail[] = [
  {
    icon: <CalendarIcon />,
    label: "When",
    value: party.dateLabel,
    action: { label: "Add to calendar", href: googleCalendarUrl(party) },
    accent: "bg-brick",
  },
  { icon: <ClockIcon />, label: "Time", value: party.timeLabel, accent: "bg-[#1f6fd1]" },
  {
    icon: <PinIcon />,
    label: "Where",
    value: party.venue,
    note: party.address,
    action: { label: "Open in Maps", href: party.mapUrl },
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
    <section id="details" ref={scope} className="town-map relative mt-20 scroll-mt-24 border-y-[3px] border-ink px-4 py-20 sm:px-6 sm:py-24">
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

        {/*
          Phones: a compact list, each row an icon tile beside its details.
          From small tablets up: street signs on posts, in a grid.
        */}
        <div className="detail-grid grid gap-y-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
          {DETAILS.map((d) => (
            <div key={d.label} className="flex flex-col items-center">
              <article className="detail-card block-card flex w-full overflow-hidden sm:block sm:flex-1">
                {/* Street-sign header */}
                <header
                  className={`flex w-16 shrink-0 items-center justify-center border-r-[3px] border-ink text-white sm:w-auto sm:justify-start sm:gap-3 sm:border-r-0 sm:border-b-[3px] sm:px-5 sm:py-3 ${d.accent}`}
                >
                  {d.icon}
                  <h3 className="sr-only font-display text-xl tracking-wide sm:not-sr-only">{d.label}</h3>
                </header>
                <div className="min-w-0 flex-1 px-4 py-3 sm:p-5">
                  <p className="text-[11px] font-extrabold tracking-[0.18em] text-ink/55 uppercase sm:hidden" aria-hidden>
                    {d.label}
                  </p>
                  <p className="font-display text-lg leading-snug sm:text-xl">{d.value}</p>
                  {d.note && <p className="mt-0.5 text-sm font-semibold text-ink/70 sm:mt-2">{d.note}</p>}
                  {d.action && (
                    <a
                      href={d.action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border-2 border-ink bg-cloud px-2.5 py-1 text-xs font-extrabold shadow-[0_2px_0_0_var(--color-ink)] transition-colors hover:bg-gold sm:mt-3"
                    >
                      {d.action.label}
                      <span aria-hidden>→</span>
                    </a>
                  )}
                </div>
              </article>
              <span className="detail-post hidden h-8 w-3 border-x-[3px] border-ink bg-[#c9ccd6] sm:block" aria-hidden />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
