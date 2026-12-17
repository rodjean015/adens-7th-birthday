"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { useCountdown } from "../_hooks/useCountdown";
import { party } from "../_lib/party";

function Tile({ value, label }: { value: number | undefined; label: string }) {
  const digitRef = useRef<HTMLSpanElement>(null);
  const display = value === undefined ? "--" : String(value).padStart(2, "0");

  // Pop the digit in every time it changes.
  useGSAP(
    () => {
      if (value === undefined) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          digitRef.current,
          { yPercent: -45, opacity: 0, scale: 0.8 },
          { yPercent: 0, opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2.5)" },
        );
      });
    },
    { dependencies: [value] },
  );

  return (
    <div className="countdown-tile block-card flex flex-col items-center overflow-hidden bg-ink px-3 pt-4 pb-3 sm:px-6">
      {/* Town-clock style display */}
      <span ref={digitRef} className="font-display text-4xl text-gold tabular-nums sm:text-6xl [text-shadow:0_0_14px_rgb(255_194_26/0.5)]">
        {display}
      </span>
      <span className="mt-1 text-xs font-extrabold tracking-widest text-white/60 uppercase sm:text-sm">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  const scope = useRef<HTMLElement>(null);
  const time = useCountdown(party.startsAt);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".countdown-tile", {
          y: 60,
          rotation: (i) => (i % 2 ? 6 : -6),
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: "back.out(1.8)",
          scrollTrigger: { trigger: scope.current, start: "top 85%" },
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} aria-label="Countdown to the party" className="relative z-20 px-6 pt-14">
      <div className="mx-auto max-w-3xl">
        {/* Blue info road sign */}
        <p className="mx-auto mb-6 w-fit rounded-lg border-[3px] border-ink bg-[#1f6fd1] p-1 shadow-[0_4px_0_0_var(--color-ink)]">
          <span className="block rounded-md border-2 border-white/90 px-4 py-1 font-display text-xl text-white">
            {time?.isOver ? "The party has started!" : "Party starts in"}
          </span>
        </p>
        <div className="grid grid-cols-4 gap-3 sm:gap-5">
          <Tile value={time?.days} label="Days" />
          <Tile value={time?.hours} label="Hours" />
          <Tile value={time?.minutes} label="Mins" />
          <Tile value={time?.seconds} label="Secs" />
        </div>
      </div>
    </section>
  );
}
