"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { party } from "../_lib/party";
import { SectionHeading } from "./SectionHeading";

/** Alternating tilt so the grid looks like photos pinned to a board. */
const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2", "-rotate-1", "rotate-1"];

export function Gallery() {
  const scope = useRef<HTMLElement>(null);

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
    <section ref={scope} className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Town hall photo board"
          title={`${party.celebrant}'s Best Moments`}
          subtitle={`Every level so far has been epic. Level ${party.age} starts with you!`}
        />

        <ul className="gallery-grid grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3">
          {party.gallery.map((photo, i) => (
            <li key={photo.src} className={`gallery-item relative ${TILTS[i % TILTS.length]}`}>
              {/* Strip of tape holding the photo to the board */}
              <span
                className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-[-4deg] bg-gold/80 shadow-sm"
                aria-hidden
              />
              <figure className="block-card p-2 transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 sm:p-3">
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg border-[3px] border-ink bg-cloud">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, 45vw"
                    className="gallery-photo scale-115 object-cover"
                  />
                </div>
                {photo.caption && (
                  <figcaption className="px-1 pt-2 text-center font-display text-base sm:pt-3 sm:text-xl">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
