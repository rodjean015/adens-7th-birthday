"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { ordinal, party } from "../_lib/party";
import { PlayerCard } from "./PlayerCard";
import { TownScene } from "./town/TownScene";

/** Splits text into per-letter spans so each letter can drop in like a brick. */
function BrickLetters({ text }: { text: string }) {
  return (
    <span aria-hidden className="inline-block">
      {Array.from(text).map((char, i) => (
        <span key={i} className="hero-letter inline-block whitespace-pre">
          {char}
        </span>
      ))}
    </span>
  );
}

export function Hero({ play }: { play: boolean }) {
  const scope = useRef<HTMLElement>(null);
  const headline = `${party.celebrant}'s ${ordinal(party.age)} Birthday`;

  // Entrance, once the loader starts leaving.
  useGSAP(
    () => {
      if (!play) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "back.out(1.7)" } })
          .from(".hero-letter", {
            y: -140,
            rotation: () => gsap.utils.random(-40, 40),
            opacity: 0,
            duration: 0.7,
            stagger: 0.035,
            ease: "bounce.out",
          })
          .from(".hero-level", { scale: 0, rotation: -12, duration: 0.5 }, "-=0.35")
          .from(".hero-copy", { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" }, "-=0.25")
          .from(".hero-cta > *", { y: 30, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.3")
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
      className="relative flex min-h-svh items-center overflow-hidden bg-linear-to-b from-[#2f9bff] via-[#63bbff] to-[#d4eeff] pt-28 pb-[280px] sm:pb-[300px]"
    >
      <TownScene play={play} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.25fr_1fr]">
        <div className="text-center lg:text-left">
          {/* <p className="hero-badge mb-5 inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-white px-4 py-1.5 text-sm font-extrabold tracking-wider uppercase">
            <span className="size-2.5 rounded-sm bg-brick" aria-hidden />
            Now entering the party
          </p> */}

          <h1 className="title-3d font-display text-6xl leading-[1.05] sm:text-7xl lg:text-8xl">
            <span className="sr-only">{headline}</span>
            <BrickLetters text={`${party.celebrant}'s`} />
            <br />
            <BrickLetters text={`${ordinal(party.age)} Birthday`} />
          </h1>

          <p className="hero-level mt-6 inline-block -rotate-3 rounded-xl border-[3px] border-ink bg-gold px-4 py-1.5 font-display text-2xl shadow-[0_4px_0_0_var(--color-ink)]">
            Level {party.age} Unlocked!
          </p>

          <p className="hero-copy mx-auto mt-6 max-w-lg text-lg font-bold text-ink lg:mx-0">
            Grab your keys, pick your dream house and roll into town for an afternoon of roleplay,
            obbies and a legendary block cake.
          </p>

          <div className="hero-cta mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a href="#rsvp" className="block-btn bg-grass text-white">
              Accept Invite
            </a>
            <a href="#details" className="block-btn bg-white">
              Party Details
            </a>
          </div>
        </div>

        <div className="hero-avatar flex justify-center pb-10">
          <PlayerCard />
        </div>
      </div>

    </section>
  );
}
