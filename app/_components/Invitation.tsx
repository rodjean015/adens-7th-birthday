"use client";

import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger } from "../_lib/gsap";
import { LoadingScreen } from "./LoadingScreen";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Countdown } from "./Countdown";
import { PartyDetails } from "./PartyDetails";
import { Gallery } from "./Gallery";
import { Wishlist } from "./Wishlist";
import { Rsvp } from "./Rsvp";
import { Footer } from "./Footer";

/**
 * Page shell. Shows the "joining server" loader first, then lets the
 * hero play its entrance once the loader starts sliding away.
 */
export function Invitation() {
  const [revealed, setRevealed] = useState(false);
  const handleReveal = useCallback(() => setRevealed(true), []);

  // Lock scrolling while the loader covers the page.
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = revealed ? "" : "hidden";
    if (revealed) ScrollTrigger.refresh();
    return () => {
      root.style.overflow = "";
    };
  }, [revealed]);

  return (
    <>
      <LoadingScreen onReveal={handleReveal} />
      <Navbar play={revealed} />
      <main>
        <Hero play={revealed} />
        <Countdown />
        <PartyDetails />
        <Gallery />
        <Wishlist />
        <Rsvp />
      </main>
      <Footer />
    </>
  );
}
