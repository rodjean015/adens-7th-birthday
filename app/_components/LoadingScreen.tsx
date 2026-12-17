"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "../_lib/gsap";
import { party } from "../_lib/party";

const STATUS_STEPS = ["Loading bricks…", "Spawning avatars…", "Joining server…"];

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

      const tl = gsap.timeline({ onComplete: () => setFinished(true) });

      tl.from(".loader-cube", {
        scale: 0,
        rotation: -200,
        duration: 0.7,
        ease: "back.out(2)",
      })
        .from(".loader-copy > *", { y: 16, opacity: 0, stagger: 0.08, duration: 0.4 }, "-=0.3")
        .to(".loader-fill", { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, "<")
        .to(
          progress,
          { value: 100, duration: 1.5, ease: "power2.inOut", onUpdate: renderProgress },
          "<",
        )
        .to(".loader-cube", { rotation: "+=90", duration: 0.35, ease: "back.inOut(2)", repeat: 3 }, "<")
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
      className="baseplate fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-ink px-6 text-white"
    >
      <div className="loader-cube toy-block size-20 rotate-12 border-white bg-brick">
        <div className="m-auto mt-5 size-6 rounded-sm border-[3px] border-white bg-white/20" />
      </div>

      <div className="loader-copy flex w-full max-w-sm flex-col items-center gap-4 text-center">
        <p className="font-display text-2xl tracking-wide sm:text-3xl">
          {party.celebrant}&apos;s Party Server
        </p>

        <div className="h-5 w-full overflow-hidden rounded-full border-[3px] border-white">
          <div className="loader-fill h-full origin-left scale-x-0 bg-grass" />
        </div>

        <p className="flex w-full justify-between text-sm font-bold text-white/70">
          <span ref={statusRef}>{STATUS_STEPS[0]}</span>
          <span ref={percentRef}>0%</span>
        </p>
      </div>
    </div>
  );
}
