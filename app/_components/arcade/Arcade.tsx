"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { gsap, MOTION_OK, useGSAP } from "../../_lib/gsap";
import { party } from "../../_lib/party";
import { SectionHeading } from "../SectionHeading";
import { BalloonPop } from "./BalloonPop";
import { GiftCatcher } from "./GiftCatcher";
import { PhotoMatch } from "./PhotoMatch";

const stroke = { stroke: "#191b24", strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" } as const;

function CardsIcon() {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
      <rect x="4" y="7" width="14" height="19" rx="3" transform="rotate(-12 11 16)" {...stroke} fill="#fff" />
      <rect x="14" y="6" width="14" height="19" rx="3" transform="rotate(10 21 15)" {...stroke} fill="#ffc21a" />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
      <rect x="5" y="12" width="22" height="16" rx="2" {...stroke} fill="#fff" />
      <path d="M16 12v16M5 18h22" {...stroke} fill="none" />
      <path d="M16 12c-4-6-9-4-7-1s7 1 7 1zm0 0c4-6 9-4 7-1s-7 1-7 1z" {...stroke} fill="#ffc21a" />
    </svg>
  );
}

function BalloonIcon() {
  return (
    <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
      <path d="M16 23c-1 3 2 4 0 7" {...stroke} fill="none" />
      <ellipse cx="16" cy="12" rx="8" ry="10" {...stroke} fill="#fff" />
      <path d="M14 23h4l-2-2z" {...stroke} fill="#fff" />
    </svg>
  );
}

const GAMES = [
  {
    id: "photo-match",
    name: "Photo Match",
    blurb: `Flip the cards and find every pair of ${party.celebrant}'s photos.`,
    color: "bg-sky",
    Icon: CardsIcon,
    Game: PhotoMatch,
  },
  {
    id: "gift-catcher",
    name: "Gift Catcher",
    blurb: "Drive the pickup, catch the gifts and dodge the storm clouds.",
    color: "bg-brick",
    Icon: GiftIcon,
    Game: GiftCatcher,
  },
  {
    id: "balloon-pop",
    name: "Balloon Pop",
    blurb: "Pop as many party balloons as you can in 30 seconds.",
    color: "bg-grape",
    Icon: BalloonIcon,
    Game: BalloonPop,
  },
] as const;

/** The town arcade: three quick mini games in one cabinet. */
export function Arcade() {
  const scope = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState(0);
  const active = GAMES[selected];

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
        gsap.from(".arcade-tab, .arcade-cabinet", {
          y: 60,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "back.out(1.6)",
          clearProps: "transform",
          scrollTrigger: { trigger: ".arcade-body", start: "top 80%" },
        });
      });
    },
    { scope },
  );

  // Arrow keys move between tabs, as screen-reader users expect.
  function onTabKey(event: KeyboardEvent) {
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (delta === undefined) return;
    event.preventDefault();
    const next = (selected + delta + GAMES.length) % GAMES.length;
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      id="arcade"
      ref={scope}
      className="relative scroll-mt-24 overflow-hidden border-b-[3px] border-ink bg-[#2b1d6b] px-6 py-28"
    >
      <div className="baseplate pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Town arcade"
          title="Play While You Wait"
          subtitle={`Warm up for ${party.celebrant}'s party with a mini game. Best scores are saved on this device.`}
          tone="inverse"
        />

        <div className="arcade-body grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_420px] md:gap-10">
          <div role="tablist" aria-label="Mini games" onKeyDown={onTabKey} className="grid grid-cols-3 gap-2.5 md:grid-cols-1 md:gap-4">
            {GAMES.map((game, i) => {
              const isActive = i === selected;
              return (
                <button
                  key={game.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${game.id}`}
                  aria-selected={isActive}
                  aria-controls="arcade-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setSelected(i)}
                  className={`arcade-tab block-card flex flex-col items-center gap-2 p-2.5 text-center transition-colors md:flex-row md:gap-4 md:p-4 md:text-left ${
                    isActive ? "bg-gold" : "bg-white hover:bg-cloud"
                  } focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold`}
                >
                  <span className={`toy-block flex size-12 shrink-0 items-center justify-center md:size-14 ${game.color}`}>
                    <game.Icon />
                  </span>
                  <span>
                    <span className="block font-display text-base leading-tight sm:text-lg md:text-xl">{game.name}</span>
                    <span className="mt-0.5 hidden text-sm font-semibold text-ink/70 md:block">{game.blurb}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="arcade-cabinet mx-auto w-full max-w-[420px]">
            <div className="block-card bg-ink p-3 sm:p-4">
              {/* Cabinet marquee */}
              <p className="mb-3 rounded-lg border-[3px] border-white/20 bg-brick px-3 py-1.5 text-center font-display text-xl text-white [text-shadow:0_2px_0_var(--color-ink)]">
                {active.name}
              </p>
              <div id="arcade-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`}>
                <active.Game key={active.id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
