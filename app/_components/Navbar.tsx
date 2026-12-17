"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "../_lib/gsap";
import { party } from "../_lib/party";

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
      <nav className="block-card mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 max-[359px]:px-2 sm:gap-4 sm:px-4 py-2.5 shadow-[0_4px_0_0_var(--color-ink)]">
        <a href="#top" className="flex items-center gap-2.5 font-display text-base whitespace-nowrap sm:text-lg">
          <span className="toy-block size-7 rotate-12 rounded-md bg-brick" aria-hidden />
          {party.celebrant}&apos;s Server
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-2 text-sm font-bold text-ink/60 sm:flex">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-grass opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-grass" />
            </span>
            Server online
          </span>
          <a href="#arcade" aria-label="Play mini games" className="block-btn bg-sky px-3 py-1 text-base text-white max-[359px]:px-2 sm:px-4 sm:py-1.5">
            <svg viewBox="0 0 24 24" className="size-7 sm:hidden" aria-hidden>
              <path
                d="M7 7h10a5 5 0 0 1 4.8 6.4l-1 3.4a2.5 2.5 0 0 1-4.3.9L14.6 15H9.4l-1.9 2.7a2.5 2.5 0 0 1-4.3-.9l-1-3.4A5 5 0 0 1 7 7z"
                fill="#fff"
                stroke="#191b24"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M7 10v4M5 12h4" stroke="#191b24" strokeWidth="2" strokeLinecap="round" />
              <circle cx="16.5" cy="11" r="1.2" fill="#191b24" />
              <circle cx="18" cy="13.5" r="1.2" fill="#191b24" />
            </svg>
            <span className="hidden sm:inline">Play</span>
          </a>
          <a href="#rsvp" className="block-btn bg-gold px-3 py-1.5 text-base max-[359px]:px-2 sm:px-4">
            RSVP
          </a>
        </div>
      </nav>
    </header>
  );
}
