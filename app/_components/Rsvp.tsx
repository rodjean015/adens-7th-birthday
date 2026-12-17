"use client";

import { useRef, useState } from "react";
import { burstBricks } from "../_lib/confetti";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { googleCalendarUrl, party } from "../_lib/party";
import { SocialLinks } from "./SocialLinks";

const CALENDAR_URL = googleCalendarUrl(party);

export function Rsvp() {
  const scope = useRef<HTMLElement>(null);
  const [accepted, setAccepted] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".rsvp-card", {
          y: 100,
          scale: 0.9,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: scope.current, start: "top 75%" },
        });
        // The house-number plaque swings gently, as if hanging from a nail.
        gsap.fromTo(
          ".rsvp-trophy",
          { rotation: -5 },
          { rotation: 5, transformOrigin: "50% 0%", duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 },
        );
      });
    },
    { scope },
  );

  const handleAccept = contextSafe((event: React.MouseEvent<HTMLButtonElement>) => {
    burstBricks(event.currentTarget);
    setAccepted(true);
    gsap.fromTo(".rsvp-card", { scale: 0.97 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
  });

  return (
    <section id="rsvp" ref={scope} className="scroll-mt-24 px-6 py-28">
      <div className="rsvp-card mx-auto max-w-3xl">
        {/* Roof, so the whole card reads as the party house */}
        <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="-mb-[3px] block h-24 w-full sm:h-32" aria-hidden>
          <path d="M6 126 L300 6 L594 126 Z" fill="#e8392e" stroke="#191b24" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <ellipse cx="300" cy="80" rx="22" ry="22" fill="#ffe58a" stroke="#191b24" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="block-card relative rounded-t-none p-8 text-center sm:p-14">
          {/* House-number plaque */}
          <div className="rsvp-trophy mx-auto mb-6 flex h-16 w-fit px-5 items-center justify-center rounded-xl border-[3px] border-ink bg-[#1f6fd1] font-display text-4xl text-white shadow-[0_4px_0_0_var(--color-ink)]">
            No. {party.age}
          </div>

          <p className="mb-3 text-sm font-extrabold tracking-[0.2em] text-sky uppercase">Your house is ready</p>
          <h2 className="font-display text-4xl sm:text-5xl">Moving in for the party?</h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-ink/65">
            Please let us know by <strong className="text-ink">{party.rsvpBy}</strong> so we can save
            you a spot (and a slice of cake).
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={handleAccept}
              disabled={accepted}
              className="block-btn bg-grass text-white disabled:cursor-default"
            >
              {accepted ? "Key Claimed!" : "Claim My House Key"}
            </button>
            <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="block-btn bg-white">
              Add to Calendar
            </a>
          </div>

          <div aria-live="polite">
            {accepted && (
              <div className="mt-8 rounded-xl border-[3px] border-dashed border-ink/30 bg-cloud px-5 py-5">
                <p className="mb-4 font-semibold">
                  Awesome! Lock in your spot by sending {party.host.name} a message:
                </p>
                <SocialLinks socials={party.host.socials} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
