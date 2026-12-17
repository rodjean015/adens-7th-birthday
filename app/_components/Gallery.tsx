"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { party } from "../_lib/party";
import { SectionHeading } from "./SectionHeading";

/** Alternating tilt so the grid looks like photos pinned to a board. */
const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1"];

const PHOTOS = party.gallery;

/** Full-screen photo viewer: arrows, swipes and the keyboard move between photos. */
function Lightbox({ index, onChange, onClose }: { index: number | null; onChange: (i: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);

  useEffect(() => {
    const el = dialog.current!;
    if (index === null) {
      if (el.open) el.close();
      return;
    }
    if (!el.open) el.showModal();
    // Keep the page behind still while the viewer is open.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [index]);

  const step = (delta: number) => {
    if (index !== null) onChange((index + delta + PHOTOS.length) % PHOTOS.length);
  };

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  function onSwipeEnd(event: PointerEvent) {
    if (swipeStart.current === null) return;
    const dx = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }

  const photo = index === null ? null : PHOTOS[index];

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onKeyDown={onKeyDown}
      aria-label="Photo viewer"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
    >
      {photo && index !== null && (
        <div
          className="flex h-full flex-col items-center justify-center gap-4 p-4"
          onClick={(event) => event.target === event.currentTarget && onClose()}
        >
          <figure
            className="block-card w-[min(100%,calc(68dvh*0.75+1.5rem))] touch-pan-y p-2 select-none sm:p-3"
            onPointerDown={(event) => (swipeStart.current = event.clientX)}
            onPointerUp={onSwipeEnd}
            onPointerCancel={() => (swipeStart.current = null)}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg border-[3px] border-ink bg-cloud">
              <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 520px, 92vw" className="object-cover" draggable={false} />
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-1 pt-2 sm:pt-3">
              <span className="font-display text-lg sm:text-xl">{photo.caption}</span>
              <span className="text-sm font-extrabold text-ink/55 tabular-nums">
                {index + 1} / {PHOTOS.length}
              </span>
            </figcaption>
          </figure>

          <div className="flex items-center gap-3">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="block-btn bg-white px-4 py-2">
              ←
            </button>
            <button type="button" onClick={onClose} className="block-btn bg-gold px-5 py-2">
              ✕ Close
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className="block-btn bg-white px-4 py-2">
              →
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function Gallery() {
  const scope = useRef<HTMLElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [viewing, setViewing] = useState<number | null>(null);

  // Phones: which photo is centred in the swipeable strip.
  function onStripScroll() {
    const el = strip.current!;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const items = Array.from(el.children) as HTMLElement[];
    const nearest = items.reduce(
      (best, item, i) => {
        const distance = Math.abs(item.offsetLeft + item.offsetWidth / 2 - middle);
        return distance < best.distance ? { i, distance } : best;
      },
      { i: 0, distance: Infinity },
    );
    if (nearest.i !== active) setActive(nearest.i);
  }

  function showInStrip(i: number) {
    const el = strip.current!;
    const item = el.children[i] as HTMLElement;
    el.scrollTo({ left: item.offsetLeft - (el.clientWidth - item.offsetWidth) / 2, behavior: "smooth" });
  }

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

        gsap.from(".gallery-item", {
          y: 120,
          scale: 0.8,
          rotation: (i) => (i % 2 ? 14 : -14),
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.5)",
          stagger: { each: 0.1, grid: "auto", from: "start" },
          scrollTrigger: { trigger: ".gallery-grid", start: "top 80%" },
        });

        // Gentle parallax on each photo inside its frame.
        gsap.utils.toArray<HTMLElement>(".gallery-photo").forEach((photo) => {
          gsap.fromTo(
            photo,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Town hall photo board"
          title={`${party.celebrant}'s Best Moments`}
          subtitle={`Every level so far has been epic. Level ${party.age} starts with you!`}
        />

        {/*
          Phones: a swipeable strip, one photo at a time with the next peeking in.
          From small tablets up: a pinned-photo grid.
        */}
        <ul
          ref={strip}
          onScroll={onStripScroll}
          className="gallery-grid relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[12vw] pt-5 pb-8 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:p-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
        >
          {PHOTOS.map((photo, i) => (
            <li
              key={photo.src}
              className={`gallery-item relative w-[76vw] shrink-0 snap-center sm:w-auto ${TILTS[i % TILTS.length]}`}
            >
              {/* Strip of tape holding the photo to the board */}
              <span
                className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-gold/80 shadow-sm"
                aria-hidden
              />
              <button
                type="button"
                onClick={() => setViewing(i)}
                aria-label={`View larger: ${photo.alt}`}
                className="block w-full cursor-zoom-in rounded-[1.25rem] text-left focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                <figure className="block-card p-2 transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 sm:p-3">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg border-[3px] border-ink bg-cloud">
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 76vw"
                      className="gallery-photo scale-115 object-cover"
                    />
                  </div>
                  {photo.caption && (
                    <figcaption className="px-1 pt-2 text-center font-display text-lg sm:pt-3 sm:text-xl">
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              </button>
            </li>
          ))}
        </ul>

        {/* Phones: where you are in the strip */}
        <div className="flex flex-col items-center gap-2.5 sm:hidden">
          <div className="flex gap-2">
            {PHOTOS.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => showInStrip(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === active}
                className={`h-3 rounded-full border-2 border-ink transition-all ${i === active ? "w-7 bg-ink" : "w-3 bg-white"}`}
              />
            ))}
          </div>
          <p className="text-sm font-bold text-ink/60">Swipe for more · tap a photo to zoom</p>
        </div>
      </div>

      <Lightbox index={viewing} onChange={setViewing} onClose={() => setViewing(null)} />
    </section>
  );
}
