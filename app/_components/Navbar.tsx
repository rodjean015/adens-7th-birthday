"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "../_lib/gsap";
import { party } from "../_lib/party";
import { House } from "./town/House";

export function Navbar({ play }: { play: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!play) return;
      gsap.from(ref.current, { yPercent: -120, duration: 0.7, delay: 0.5, ease: "back.out(1.6)" });
    },
    { dependencies: [play] },
  );

  return (
    <header ref={ref} className="fixed inset-x-0 top-4 z-40 px-4">
      <nav className="block-card mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2.5 shadow-[0_4px_0_0_var(--color-ink)]">
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg">
          <House variant="cottage" wall="#ffd6e5" roof="#e8392e" accent="#ffffff" className="w-8" />
          {party.celebrant}&apos;s Town
        </a>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 text-sm font-bold text-ink/60 sm:flex">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-grass opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-grass" />
            </span>
            Town open
          </span>
          <a href="#rsvp" className="block-btn bg-gold px-4 py-1.5 text-base">
            RSVP
          </a>
        </div>
      </nav>
    </header>
  );
}
