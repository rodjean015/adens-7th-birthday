"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../../_lib/gsap";
import { Car } from "./Car";
import { House } from "./House";
import { PalmTree } from "./PalmTree";
import { WelcomeSign } from "./WelcomeSign";

/** The street, left to right. Wide screens see it all; narrow ones see the middle. */
const STREET = [
  { kind: "house", variant: "cottage", wall: "#ffd6e5", roof: "#e8392e", accent: "#ffffff" },
  { kind: "palm" },
  { kind: "house", variant: "modern", wall: "#ffffff", roof: "#3b4252", accent: "#9fd8ff" },
  { kind: "house", variant: "cottage", wall: "#fff1b8", roof: "#1f9bff", accent: "#ffffff" },
  { kind: "palm" },
  { kind: "sign" },
  { kind: "palm" },
  { kind: "house", variant: "modern", wall: "#e9ecf2", roof: "#22b45a", accent: "#ffffff" },
  { kind: "house", variant: "cottage", wall: "#c8f1d8", roof: "#7b5cff", accent: "#ffd6e5" },
  { kind: "palm" },
  { kind: "house", variant: "modern", wall: "#ffe0c2", roof: "#3b4252", accent: "#ffffff" },
] as const;

const CLOUDS = [
  { top: "12%", width: 150, duration: 70 },
  { top: "26%", width: 110, duration: 95 },
  { top: "8%", width: 90, duration: 120 },
];

/** Height of the road + sidewalk; buildings stand on top of it. */
const GROUND = "bottom-[108px]";

function Cloud({ width }: { width: number }) {
  return (
    <svg viewBox="0 0 120 50" width={width} aria-hidden>
      <g fill="#fff" opacity="0.92">
        <ellipse cx="60" cy="34" rx="56" ry="16" />
        <circle cx="42" cy="26" r="16" />
        <circle cx="68" cy="20" r="20" />
      </g>
    </svg>
  );
}

export function TownScene({ play }: { play: boolean }) {
  const scope = useRef<HTMLDivElement>(null);

  // Ambient life: sun, clouds, traffic, palms, glowing windows.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const width = () => scope.current!.offsetWidth;

        gsap.to(".town-sun-rays", { rotation: 360, svgOrigin: "60 60", duration: 40, ease: "none", repeat: -1 });

        gsap.utils.toArray<HTMLElement>(".town-cloud").forEach((cloud, i) => {
          gsap
            .fromTo(cloud, { x: -200 }, { x: () => width() + 200, duration: CLOUDS[i].duration, ease: "none", repeat: -1 })
            .progress(0.2 + i * 0.3);
        });

        gsap.to(".palm-fronds", {
          rotation: 5,
          svgOrigin: "50 56",
          duration: 1.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: 0.3,
        });

        gsap.to(".town-window", {
          opacity: 0.55,
          duration: 0.9,
          ease: "sine.inOut",
          stagger: { each: 0.35, from: "random", repeat: -1, yoyo: true },
        });

        // Traffic: one car each way, plus wheels that actually spin.
        gsap.fromTo(".car-east", { x: -160 }, { x: () => width() + 160, duration: 9, ease: "none", repeat: -1, delay: 1 });
        gsap.fromTo(".car-west", { x: () => width() + 160 }, { x: -160, duration: 12, ease: "none", repeat: -1, delay: 3 });
        gsap.to(".car-wheel", { rotation: 360, transformOrigin: "50% 50%", duration: 0.6, ease: "none", repeat: -1 });
        gsap.to(".car-body", { y: -1.5, duration: 0.18, ease: "sine.inOut", yoyo: true, repeat: -1 });

        // Depth on scroll: far layers drift slower than the street.
        const scrub = { trigger: scope.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".town-sun", { y: 160, ease: "none", scrollTrigger: scrub });
        gsap.to(".town-far", { yPercent: 18, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope },
  );

  // The town builds itself as the loader leaves.
  useGSAP(
    () => {
      if (!play) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ defaults: { ease: "back.out(1.6)" } })
          .from(".town-sun", { y: 200, scale: 0.5, duration: 1.2, ease: "power3.out" }, 0)
          .from(".town-far", { yPercent: 100, duration: 1, ease: "power3.out" }, 0.1)
          .from(".town-lot", { y: 240, duration: 0.7, stagger: { each: 0.06, from: "center" } }, 0.2)
          .from(".town-sign", { y: -320, rotation: -12, duration: 0.9, ease: "bounce.out" }, 0.6);
      });
    },
    { scope, dependencies: [play] },
  );

  return (
    <div ref={scope} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Sun */}
      <svg viewBox="0 0 120 120" className="town-sun absolute top-[13%] right-[5%] hidden w-32 sm:block">
        <g className="town-sun-rays" fill="#ffe27a">
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x="56" y="2" width="8" height="18" rx="4" transform={`rotate(${i * 30} 60 60)`} />
          ))}
        </g>
        <circle cx="60" cy="60" r="32" fill="#ffd23f" stroke="#191b24" strokeWidth="3" />
      </svg>

      {/* Clouds */}
      {CLOUDS.map((c) => (
        <div key={c.top} className="town-cloud absolute left-0" style={{ top: c.top }}>
          <Cloud width={c.width} />
        </div>
      ))}

      {/* Distant skyline */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="xMidYMax slice"
        className={`town-far absolute inset-x-0 ${GROUND} h-[220px] w-full`}
      >
        <g fill="#b7defd">
          <rect x="40" y="90" width="90" height="130" />
          <rect x="150" y="40" width="70" height="180" />
          <rect x="240" y="110" width="110" height="110" />
          <rect x="420" y="60" width="80" height="160" />
          <rect x="520" y="120" width="120" height="100" />
          <rect x="700" y="20" width="64" height="200" />
          <rect x="780" y="80" width="100" height="140" />
          <rect x="960" y="50" width="76" height="170" />
          <rect x="1060" y="110" width="120" height="110" />
          <rect x="1220" y="70" width="70" height="150" />
          <rect x="1310" y="120" width="110" height="100" />
        </g>
      </svg>

      {/* Street of houses */}
      <div className={`absolute inset-x-0 ${GROUND} flex items-end justify-center gap-3 sm:gap-6`}>
        {STREET.map((lot, i) => (
          <div key={i} className="town-lot shrink-0">
            {lot.kind === "palm" && <PalmTree className="w-[60px] sm:w-[80px]" />}
            {lot.kind === "sign" && <WelcomeSign />}
            {lot.kind === "house" && (
              <House
                variant={lot.variant}
                wall={lot.wall}
                roof={lot.roof}
                accent={lot.accent}
                className={lot.variant === "modern" ? "w-[130px] sm:w-[160px]" : "w-[112px] sm:w-[140px]"}
              />
            )}
          </div>
        ))}
      </div>

      {/* Sidewalk + road */}
      <div className="absolute inset-x-0 bottom-24 h-3 border-t-[3px] border-ink bg-[#d9dde6]" />
      <div className="absolute inset-x-0 bottom-0 h-24 border-t-[3px] border-ink bg-[#3d4250]">
        <div className="absolute inset-x-0 top-[45%] h-1.5 bg-[repeating-linear-gradient(90deg,#ffd23f_0_40px,transparent_40px_80px)]" />
        <div className="car-west absolute top-1 left-0 w-[96px]">
          <div className="car-body -scale-x-100">
            <Car color="#1f9bff" />
          </div>
        </div>
        <div className="car-east absolute bottom-1 left-0 w-[110px]">
          <div className="car-body">
            <Car color="#e8392e" />
          </div>
        </div>
      </div>
    </div>
  );
}
