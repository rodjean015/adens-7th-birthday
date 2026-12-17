"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "../_lib/gsap";
import { party } from "../_lib/party";
import { Car } from "./town/Car";
import { House } from "./town/House";

const STATUS_STEPS = ["Paving the roads…", "Building houses…", "Handing out keys…"];

type Props = {
  /** Called the moment the loader begins to leave, so the hero can animate in underneath. */
  onReveal: () => void;
};

export function LoadingScreen({ onReveal }: Props) {
  const scope = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const [finished, setFinished] = useState(false);

  useGSAP(
    () => {
      const progress = { value: 0 };
      const renderProgress = () => {
        const pct = Math.round(progress.value);
        const step = Math.min(STATUS_STEPS.length - 1, Math.floor(pct / 34));
        percentRef.current!.textContent = `${pct}%`;
        statusRef.current!.textContent = STATUS_STEPS[step];
      };

      // Park the car just in front of the house at the end of the road.
      const parkingSpot = () => {
        const lane = scope.current!.querySelector<HTMLElement>(".loader-lane")!;
        const car = lane.querySelector<HTMLElement>(".loader-car")!;
        const house = lane.querySelector<SVGElement>(".loader-house")!;
        return lane.offsetWidth - car.offsetWidth - house.getBoundingClientRect().width - 6;
      };

      const tl = gsap.timeline({ onComplete: () => setFinished(true) });

      tl.from(".loader-title", { y: 20, opacity: 0, duration: 0.4 })
        .from(".loader-road", { scaleX: 0, duration: 0.5, ease: "power3.out" }, "-=0.1")
        .from(".loader-house", { y: -60, opacity: 0, duration: 0.6, ease: "bounce.out" }, "-=0.2")
        .from(".loader-status", { opacity: 0, duration: 0.3 }, "<")
        // The car drives to the house as loading progresses.
        .to(".loader-car", { x: parkingSpot, duration: 1.5, ease: "power2.inOut" })
        .to(".loader-car .car-wheel", { rotation: 720, transformOrigin: "50% 50%", duration: 1.5, ease: "power2.inOut" }, "<")
        .to(progress, { value: 100, duration: 1.5, ease: "power2.inOut", onUpdate: renderProgress }, "<")
        .to(".loader-house", { scale: 1.15, duration: 0.15, yoyo: true, repeat: 1 })
        .add(onReveal)
        .to(scope.current, { yPercent: -100, duration: 0.85, ease: "power4.inOut" });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) tl.timeScale(4);
    },
    { scope },
  );

  if (finished) return null;

  return (
    <div
      ref={scope}
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-linear-to-b from-[#2f9bff] to-[#9ad6ff] px-6"
    >
      <p className="loader-title title-3d mb-10 text-center font-display text-4xl sm:text-5xl">
        Loading {party.celebrant}&apos;s Town
      </p>

      <div className="w-full max-w-md">
        {/* Road with the car driving toward the party house */}
        <div className="loader-lane relative h-24">
          <div className="loader-car absolute bottom-0 left-0 w-20">
            <Car color="#e8392e" />
          </div>
          <House
            variant="cottage"
            wall="#ffd6e5"
            roof="#e8392e"
            accent="#ffffff"
            className="loader-house absolute right-0 bottom-0 w-20"
          />
        </div>
        <div className="loader-road town-road h-6 origin-left rounded-md border-[3px] border-ink" />

        <p className="loader-status mt-4 flex justify-between text-sm font-extrabold text-ink">
          <span ref={statusRef}>{STATUS_STEPS[0]}</span>
          <span ref={percentRef}>0%</span>
        </p>
      </div>
    </div>
  );
}
