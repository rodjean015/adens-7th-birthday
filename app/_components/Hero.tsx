"use client";

import { Suspense, use, useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { ordinal, party } from "../_lib/party";
import { PlayerCard } from "./PlayerCard";
import { TownScene } from "./town/TownScene";

/** Personal invites: a name tag for the guest, read from the streamed URL data. */
function GuestTag({ name }: { name: Promise<string | null> }) {
  const guestName = use(name);
  if (!guestName) return null;
  return (
    <p className="hero-guest mb-5 inline-flex max-w-full items-center lg:col-start-1 lg:row-start-1 lg:mb-6 gap-3 rounded-2xl border-[3px] border-ink bg-white py-2 pr-5 pl-2 text-left shadow-[0_4px_0_0_var(--color-ink)]">
      <span className="hero-guest-tag shrink-0 rounded-lg border-2 border-ink bg-grass px-2.5 py-1 text-xs font-extrabold tracking-wider text-white uppercase">
        Invite for
      </span>
      <span className="font-display text-xl leading-tight sm:text-3xl">{guestName}</span>
    </p>
  );
}

/**
 * Splits text into per-letter spans so each letter can drop in like a brick.
 * Letters are grouped per word so a line can only wrap between words.
 */
function BrickLetters({ text }: { text: string }) {
  return (
    <span aria-hidden>
      {text.split(" ").map((word, w) => (
        <span key={w}>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, i) => (
              <span key={i} className="hero-letter inline-block">
                {char}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

type HeroProps = {
  play: boolean;
  /** Guest this personal invitation is addressed to, if any (resolves to null for none). */
  guestName?: Promise<string | null>;
};

export function Hero({ play, guestName }: HeroProps) {
  const scope = useRef<HTMLElement>(null);
  const headline = `${party.celebrant}'s ${ordinal(party.age)} Birthday`;

  // Entrance, once the loader starts leaving.
  useGSAP(
    () => {
      if (!play) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });

        // Personal invites: the guest's name tag drops in first. It streams in
        // while the loader is showing, so it is on the page by the time we play.
        const hasGuest = Boolean(scope.current?.querySelector(".hero-guest"));
        if (hasGuest) {
          tl.from(".hero-guest", { y: -80, scale: 0.6, opacity: 0, duration: 0.7, ease: "bounce.out" })
            .from(".hero-guest-tag", { scale: 0, rotation: -20, duration: 0.4 }, "-=0.25")
            .to(".hero-guest-tag", { scale: 1.12, duration: 0.15, yoyo: true, repeat: 1, ease: "power1.inOut" });
        }

        tl.from(
          ".hero-letter",
          {
            y: -140,
            rotation: () => gsap.utils.random(-40, 40),
            opacity: 0,
            duration: 0.7,
            stagger: 0.035,
            ease: "bounce.out",
          },
          hasGuest ? "-=0.3" : 0,
        )
          .from(".hero-level", { scale: 0, rotation: -12, duration: 0.5 }, "-=0.35")
          .from(".hero-copy", { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" }, "-=0.25")
          // Buttons have a CSS transform transition for hover/press, so GSAP can't
          // trust their computed position: animate to an explicit y: 0, then hand
          // `transform` back to CSS so the hover lift keeps working.
          .fromTo(
            ".hero-cta > *",
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, clearProps: "transform" },
            "-=0.3",
          )
          .from(".hero-avatar", { y: 260, rotation: 12, opacity: 0, duration: 0.9, ease: "elastic.out(1, 0.6)" }, 0.2)
          .from(".player-level", { scale: 0, rotation: -45, duration: 0.5 }, "-=0.4")
          .from(".hero-sidekick", { scale: 0, rotation: -30, duration: 0.6, ease: "back.out(2)" }, "-=0.3");
      });
    },
    { scope, dependencies: [play] },
  );

  // Looping idle animations for the player card and avatar.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.to(".player-card", { rotation: -2, y: -8, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(".avatar", { y: -14, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(".avatar-shadow", { scaleX: 0.8, opacity: 0.6, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(".avatar-hat", { rotation: 8, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 });
        gsap.to(".avatar-hat-pom", { x: 5, y: 2, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 });

        gsap
          .timeline({ repeat: -1, repeatDelay: 1.6 })
          .to(".avatar-arm", { rotation: -150, transformOrigin: "50% 10%", duration: 0.4, ease: "back.out(2)" })
          .to(".avatar-arm", { rotation: -120, duration: 0.25, yoyo: true, repeat: 3, ease: "sine.inOut" })
          .to(".avatar-arm", { rotation: 0, duration: 0.5, ease: "power2.inOut" })
          .to(".avatar-eye", { scaleY: 0.15, duration: 0.12, yoyo: true, repeat: 1 }, "-=0.3");
      });
    },
    { scope },
  );

  return (
    <section
      id="top"
      ref={scope}
      className="relative flex min-h-svh items-center overflow-hidden bg-linear-to-b from-[#2f9bff] via-[#63bbff] to-[#d4eeff] pt-24 pb-[350px] sm:pt-28 sm:pb-[400px] lg:pb-[300px]"
    >
      <TownScene play={play} />

      {/*
        One grid for both layouts. Phones stack: name tag, title, photo card,
        badge, copy, buttons. Desktop puts the text in the left column and
        the photo card in the right column, spanning all text rows.
      */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 justify-items-center px-5 text-center sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:justify-items-start lg:gap-x-16 lg:text-left">
        {/* <p className="hero-badge mb-5 inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-white px-4 py-1.5 text-sm font-extrabold tracking-wider uppercase">
          <span className="size-2.5 rounded-sm bg-brick" aria-hidden />
          Now entering the party
        </p> */}

        {guestName && (
          <Suspense fallback={null}>
            <GuestTag name={guestName} />
          </Suspense>
        )}

        <h1 className="title-3d font-display text-[clamp(2.75rem,13vw,4.5rem)] leading-[1.05] sm:text-7xl lg:col-start-1 lg:row-start-2 lg:text-8xl">
          <span className="sr-only">{headline}</span>
          <BrickLetters text={`${party.celebrant}'s`} />
          <br />
          <BrickLetters text={`${ordinal(party.age)} Birthday`} />
        </h1>

        <div className="hero-avatar my-8 flex justify-center sm:my-10 lg:col-start-2 lg:row-span-5 lg:row-start-1 lg:my-0 lg:self-center lg:justify-self-center lg:pb-10">
          <PlayerCard />
        </div>

        <p className="hero-level inline-block -rotate-3 rounded-xl border-[3px] border-ink bg-gold px-4 py-1.5 font-display text-xl shadow-[0_4px_0_0_var(--color-ink)] sm:text-2xl lg:col-start-1 lg:row-start-3 lg:mt-6">
          Level {party.age} Unlocked!
        </p>

        <p className="hero-copy mx-auto mt-5 max-w-lg text-base font-bold text-ink sm:mt-6 sm:text-lg lg:col-start-1 lg:row-start-4 lg:mx-0">
          Grab your keys, pick your dream house and roll into town for an afternoon of roleplay,
          obbies and a legendary block cake.
        </p>

        {/* Side by side, full width on phones; natural width from small tablets up */}
        <div className="hero-cta mt-7 grid w-full max-w-sm grid-cols-2 gap-3 sm:mt-9 sm:flex sm:w-auto sm:max-w-none sm:gap-4 lg:col-start-1 lg:row-start-5">
          <a href="#rsvp" className="block-btn bg-grass px-3 text-base text-white sm:px-[1.6rem] sm:text-lg">
            Accept Invite
          </a>
          <a href="#details" className="block-btn bg-white px-3 text-base sm:px-[1.6rem] sm:text-lg">
            Party Details
          </a>
        </div>
      </div>
    </section>
  );
}
