"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "../../_lib/gsap";
import { Car } from "./Car";
import { FERRIS_HUB, FerrisWheel } from "./FerrisWheel";
import { House } from "./House";
import { PalmTree } from "./PalmTree";
import { RollerCoaster } from "./RollerCoaster";
import { WelcomeSign } from "./WelcomeSign";

/** The street, left to right, centred in the panorama. */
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
  const pano = useRef<HTMLDivElement>(null);
  const startLeft = useRef(0);
  const demo = useRef<gsap.core.Tween | null>(null);
  const [explored, setExplored] = useState(false);

  // Below desktop the panorama is wider than the screen: start on the welcome sign.
  useEffect(() => {
    const el = pano.current!;
    if (getComputedStyle(el).overflowX === "hidden") return;
    const sign = el.querySelector(".town-sign")!.getBoundingClientRect();
    const view = el.getBoundingClientRect();
    el.scrollLeft += sign.left + sign.width / 2 - (view.left + view.width / 2);
    startLeft.current = el.scrollLeft;
  }, []);

  function onPanoScroll() {
    if (demo.current?.isActive()) return; // our own demo swipe doesn't count
    if (!explored && Math.abs(pano.current!.scrollLeft - startLeft.current) > 30) setExplored(true);
  }

  // A real touch always wins over the demo swipe.
  function stopDemo() {
    demo.current?.kill();
    demo.current = null;
  }

  // Ambient life: sun, clouds, traffic, palms, glowing windows.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const width = () => scope.current!.offsetWidth;
        const roadWidth = () => scope.current!.querySelector<HTMLElement>(".town-pano")!.offsetWidth;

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

        // Amusement park: the wheel turns while its gondolas stay level.
        const turn = { duration: 30, ease: "none", repeat: -1 };
        gsap.to(".ferris-wheel", { rotation: 360, svgOrigin: `${FERRIS_HUB.x} ${FERRIS_HUB.y}`, ...turn });
        gsap.utils.toArray<SVGGElement>(".ferris-gondola").forEach((gondola) => {
          gsap.to(gondola, { rotation: -360, svgOrigin: `${gondola.dataset.x} ${gondola.dataset.y}`, ...turn });
        });
        gsap.to(".ferris-light", {
          opacity: 0.25,
          duration: 0.5,
          ease: "sine.inOut",
          stagger: { each: 0.08, repeat: -1, yoyo: true },
        });

        const track = scope.current!.querySelector<SVGPathElement>(".coaster-track")!;
        gsap
          .timeline({ repeat: -1, repeatDelay: 0.8 })
          .to(".coaster-train", {
            motionPath: { path: track, align: track, alignOrigin: [0.5, 0.85], autoRotate: true },
            duration: 6,
            ease: "power1.inOut",
          })
          .fromTo(".coaster-train", { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0)
          .to(".coaster-train", { opacity: 0, duration: 0.3 }, 5.7);

        gsap.to(".pano-hint-dot", { x: 9, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: -1 });

        gsap.to(".town-window", {
          opacity: 0.55,
          duration: 0.9,
          ease: "sine.inOut",
          stagger: { each: 0.35, from: "random", repeat: -1, yoyo: true },
        });

        // Traffic: one car each way, plus wheels that actually spin.
        gsap.fromTo(".car-east", { x: -160 }, { x: () => roadWidth() + 160, duration: 9, ease: "none", repeat: -1, delay: 1 });
        gsap.fromTo(".car-west", { x: () => roadWidth() + 160 }, { x: -160, duration: 12, ease: "none", repeat: -1, delay: 3 });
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
          .from(".town-park > *", { y: 340, duration: 1, stagger: 0.15, ease: "power3.out" }, 0.15)
          .from(".town-lot", { y: 240, duration: 0.7, stagger: { each: 0.06, from: "center" } }, 0.2)
          .from(".town-sign", { y: -320, rotation: -12, duration: 0.9, ease: "bounce.out" }, 0.6)
          .from(".pano-hint", { scale: 0, duration: 0.5 }, 1.5);

        // Below desktop, show that the town scrolls: pan a little each way and back.
        const el = pano.current!;
        if (getComputedStyle(el).overflowX === "hidden") return;
        const view = { left: startLeft.current };
        demo.current = gsap.to(view, {
          keyframes: [
            { left: startLeft.current + 140, duration: 0.9 },
            { left: startLeft.current - 140, duration: 1.4 },
            { left: startLeft.current, duration: 0.9 },
          ],
          ease: "sine.inOut",
          delay: 2.1,
          onUpdate: () => {
            el.scrollLeft = view.left;
          },
        });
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

      {/*
        Ground-level panorama. Below desktop it is wider than the screen and
        scrolls sideways (the page still scrolls vertically through it).
      */}
      <div
        ref={pano}
        onScroll={onPanoScroll}
        onPointerDown={stopDemo}
        onTouchStart={stopDemo}
        onWheel={stopDemo}
        tabIndex={-1}
        className="pointer-events-auto absolute inset-x-0 bottom-0 h-[440px] overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] lg:pointer-events-none lg:overflow-hidden [&::-webkit-scrollbar]:hidden"
      >
        <div className="town-pano relative flex h-full w-max min-w-full items-end justify-center overflow-hidden pb-[108px] lg:w-full">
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

          {/* Amusement park behind the houses */}
          <div className={`town-park absolute inset-x-0 ${GROUND}`}>
            <FerrisWheel className="absolute bottom-0 left-6 w-[200px] sm:w-[240px] lg:left-[1%] lg:w-[220px]" />
            <RollerCoaster className="absolute right-4 bottom-0 w-[360px] sm:w-[440px] lg:right-[2%]" />
          </div>

          {/*
            Street of houses. Its side padding sets the panorama's width below
            desktop, leaving open lots for the Ferris wheel and roller coaster.
          */}
          <div className="relative flex shrink-0 items-end gap-3 pr-[390px] pl-[250px] sm:gap-6 sm:pr-[470px] sm:pl-[290px] lg:px-0">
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
      </div>

      {/* Swipe hint, until the visitor's first swipe */}
      <div
        className={`absolute inset-x-0 bottom-6 flex justify-center px-4 transition-opacity duration-500 lg:hidden ${
          explored ? "opacity-0" : ""
        }`}
      >
        <p className="pano-hint flex items-center gap-2.5 rounded-2xl border-[3px] border-ink bg-gold px-4 py-2 shadow-[0_4px_0_0_var(--color-ink)]">
          {/* A finger dot sliding along a two-way arrow */}
          <svg viewBox="0 0 36 20" className="w-9 shrink-0">
            <path d="M3 10h30M8 5l-5 5 5 5M28 5l5 5-5 5" fill="none" stroke="#191b24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle className="pano-hint-dot" cx="13.5" cy="10" r="4.5" fill="#fff" stroke="#191b24" strokeWidth="2.5" />
          </svg>
          <span className="font-display text-base leading-tight whitespace-nowrap max-[359px]:text-sm">
            Swipe the town to see the rides
          </span>
        </p>
      </div>
    </div>
  );
}
