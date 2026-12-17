"use client";

import { useRef, useState } from "react";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { ordinal, party } from "../_lib/party";

type GuestLink = { name: string; path: string };

function inviteMessage(name: string, url: string) {
  return `Hi ${name}! You're invited to ${party.celebrant}'s ${ordinal(party.age)} birthday party on ${party.dateLabel}, ${party.timeLabel}. Open your invitation: ${url}`;
}

function GuestRow({ guest }: { guest: GuestLink }) {
  const [status, setStatus] = useState<"idle" | "copied" | "shared">("idle");

  // The address is read on click so links match wherever the site is hosted.
  const fullUrl = () => new URL(guest.path, window.location.origin).toString();

  const flash = (next: "copied" | "shared") => {
    setStatus(next);
    setTimeout(() => setStatus("idle"), 2000);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(inviteMessage(guest.name, fullUrl()));
    flash("copied");
  };

  const shareLink = async () => {
    const url = fullUrl();
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title: `${guest.name}, you're invited!`, text: inviteMessage(guest.name, url), url });
      flash("shared");
    } catch {
      // The guest closed the share sheet; nothing to do.
    }
  };

  return (
    <li className="guest-row block-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="min-w-0 flex-1">
        <p className="font-display text-2xl leading-tight">{guest.name}</p>
        <a
          href={guest.path}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block truncate text-sm font-semibold text-sky underline decoration-2 underline-offset-4"
        >
          {guest.path}
        </a>
      </div>
      <div className="flex shrink-0 gap-3">
        <button type="button" onClick={copy} className="block-btn bg-white px-4 py-2 text-base">
          {status === "copied" ? "Copied!" : "Copy"}
        </button>
        <button type="button" onClick={shareLink} className="block-btn bg-grass px-4 py-2 text-base text-white">
          {status === "shared" ? "Sent!" : "Share"}
        </button>
      </div>
    </li>
  );
}

export function GuestLinks({ guests }: { guests: GuestLink[] }) {
  const scope = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".guest-row", { y: 40, opacity: 0, stagger: 0.07, duration: 0.5, ease: "back.out(1.6)" });
      });
    },
    { scope },
  );

  return (
    <ul ref={scope} className="flex flex-col gap-4">
      {guests.map((g) => (
        <GuestRow key={g.path} guest={g} />
      ))}
    </ul>
  );
}
