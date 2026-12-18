"use client";

import { Suspense, use, useRef, useState, useSyncExternalStore } from "react";
import { burstBricks } from "../_lib/confetti";
import { gsap, MOTION_OK, useGSAP } from "../_lib/gsap";
import { googleCalendarUrl, ordinal, party } from "../_lib/party";
import { SocialIcon } from "./SocialLinks";

const CALENDAR_URL = googleCalendarUrl(party);
const PARTY_NAME = `${party.celebrant}'s ${ordinal(party.age)} Birthday`;
const MAX_GROUP = 15;

/** Opens the host's Messenger chat with the message typed in (where Messenger allows it). */
const messengerUrl = (message: string) =>
  `https://m.me/${party.host.messengerId}?text=${encodeURIComponent(message)}`;

/** Whether this device has a share sheet (phones, mostly). Never on the server. */
const canShare = () => typeof navigator.share === "function";
const noop = () => () => {};

type Props = {
  /** Personal invites pass the guest's name (resolves to null for none). */
  guestName?: Promise<string | null>;
};

/** "Your house is ready", addressed to the guest on a personal invite. */
function Kicker({ guestName }: { guestName?: Promise<string | null> }) {
  const name = guestName ? use(guestName) : null;
  return <>{name ? `${name}, your house is ready` : "Your house is ready"}</>;
}

function rsvpMessage(name: string, coming: boolean, group: number) {
  const from = name.trim() ? `This is ${name.trim()}. ` : "";
  if (!coming) {
    return `Hi! ${from}Sorry, we can't make it to ${PARTY_NAME}, but happy birthday to ${party.celebrant}! 🎂`;
  }
  const people = group === 1 ? "1 person" : `${group} people`;
  return `Hi! ${from}RSVP for ${PARTY_NAME}: we'll be there! 🎉 ${people} coming. See you on ${party.dateLabel}, ${party.timeLabel}!`;
}

/** Choose yes/no, group size and name; then copy the message and open the chat. */
function RsvpForm({ defaultName }: { defaultName: string }) {
  const [coming, setComing] = useState(true);
  const [group, setGroup] = useState(1);
  const [name, setName] = useState(defaultName);
  const [status, setStatus] = useState<"idle" | "sent" | "copied" | "failed">("idle");
  const shareSheet = useSyncExternalStore(noop, canShare, () => false);
  const message = rsvpMessage(name, coming, group);

  async function copy(after: "sent" | "copied" = "copied") {
    try {
      await navigator.clipboard.writeText(message);
      setStatus(after);
    } catch {
      setStatus(after === "sent" ? "sent" : "failed");
    }
  }

  // The phone's share sheet carries the text into Messenger (or any app) as typed.
  async function share() {
    try {
      await navigator.share({ text: message });
    } catch {
      // Closed without sharing: nothing to do.
    }
  }

  const choice = (active: boolean, color: string) =>
    `block-btn w-full px-3 py-2.5 text-base ${active ? `${color} text-white` : "bg-white text-ink/70 shadow-[0_3px_0_0_var(--color-ink)]"}`;

  return (
    <div className="rsvp-form mt-8 rounded-xl border-[3px] border-dashed border-ink/30 bg-cloud p-4 text-left sm:p-6">
      <fieldset>
        <legend className="mb-2.5 text-xs font-extrabold tracking-[0.18em] text-ink/55 uppercase">1 · Are you coming?</legend>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" aria-pressed={coming} onClick={() => setComing(true)} className={choice(coming, "bg-grass")}>
            I&apos;ll be there!
          </button>
          <button type="button" aria-pressed={!coming} onClick={() => setComing(false)} className={choice(!coming, "bg-brick")}>
            Can&apos;t make it
          </button>
        </div>
      </fieldset>

      {coming && (
        <div className="mt-6">
          <p id="rsvp-group" className="mb-2.5 text-xs font-extrabold tracking-[0.18em] text-ink/55 uppercase">
            2 · How many in your group?
          </p>
          <div className="flex items-center gap-3" role="group" aria-labelledby="rsvp-group">
            <button
              type="button"
              onClick={() => setGroup((g) => Math.max(1, g - 1))}
              disabled={group <= 1}
              aria-label="One fewer"
              className="block-btn size-12 bg-white p-0 text-2xl disabled:opacity-40"
            >
              −
            </button>
            <output aria-live="polite" className="min-w-24 text-center font-display text-3xl tabular-nums">
              {group}
              <span className="ml-1.5 font-sans text-base font-bold text-ink/60">{group === 1 ? "person" : "people"}</span>
            </output>
            <button
              type="button"
              onClick={() => setGroup((g) => Math.min(MAX_GROUP, g + 1))}
              disabled={group >= MAX_GROUP}
              aria-label="One more"
              className="block-btn size-12 bg-white p-0 text-2xl disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>
      )}

      <label className="mt-6 block">
        <span className="mb-2.5 block text-xs font-extrabold tracking-[0.18em] text-ink/55 uppercase">
          {coming ? "3" : "2"} · Your name
        </span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Juan Dela Cruz & Fam"
          autoComplete="name"
          className="w-full rounded-xl border-[3px] border-ink bg-white px-4 py-3 text-base font-semibold outline-none placeholder:text-ink/35 focus-visible:ring-4 focus-visible:ring-gold"
        />
      </label>

      <p className="mt-6 mb-2.5 text-xs font-extrabold tracking-[0.18em] text-ink/55 uppercase">Your message</p>
      <p className="rounded-xl border-2 border-ink/15 bg-white p-3.5 text-[15px] leading-relaxed">{message}</p>

      <div className="mt-5 grid gap-3">
        {/* Opens the chat with the message filled in; it's also copied, in case Messenger drops it. */}
        {/* <a
          href={messengerUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => copy("sent")}
          className="block-btn w-full bg-[#0a7cff] py-3 font-sans text-base font-extrabold text-white"
        >
          <SocialIcon platform="messenger" className="size-5 shrink-0" />
          Send on Messenger
        </a> */}
        {shareSheet && (
          <button type="button" onClick={share} className="block-btn w-full bg-white py-3 font-sans text-base font-extrabold">
            <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden>
              <path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Share with Messenger or another app
          </button>
        )}
        <button
          type="button"
          onClick={() => copy()}
          className="mx-auto block text-sm font-extrabold text-ink/60 underline decoration-2 underline-offset-4 hover:text-ink"
        >
          Just copy the message
        </button>
        <p aria-live="polite" className="min-h-5 text-center text-sm font-bold">
          {status === "sent" && (
            <span className="text-[#1f8f4e]">Opening Messenger with your message. If the box is empty, just paste: we copied it for you.</span>
          )}
          {status === "copied" && <span className="text-[#1f8f4e]">Message copied! Paste it in the chat and hit send.</span>}
          {status === "failed" && <span className="text-brick">Couldn&apos;t copy. Select the message above and copy it.</span>}
        </p>
      </div>
    </div>
  );
}

/** The form, with the guest's name filled in on a personal invite. */
function RsvpFormForGuest({ guestName }: { guestName: Promise<string | null> }) {
  return <RsvpForm defaultName={use(guestName) ?? ""} />;
}

export function Rsvp({ guestName }: Props) {
  const scope = useRef<HTMLElement>(null);
  const [accepted, setAccepted] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".rsvp-card", {
          y: 100,
          scale: 0.9,
          opacity: 0,
          duration: 0.9,
          ease: "back.out(1.4)",
          scrollTrigger: { trigger: scope.current, start: "top 75%" },
        });
        // The house-number plaque swings gently, as if hanging from a nail.
        gsap.fromTo(
          ".rsvp-trophy",
          { rotation: -5 },
          { rotation: 5, transformOrigin: "50% 0%", duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 },
        );
        // The attic light flickers on.
        gsap.to(".rsvp-attic", { backgroundColor: "#fff3b0", duration: 1.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    },
    { scope },
  );

  const handleAccept = contextSafe((event: React.MouseEvent<HTMLButtonElement>) => {
    const section = event.currentTarget.closest("section");
    burstBricks(event.currentTarget);
    setAccepted(true);
    gsap.fromTo(".rsvp-card", { scale: 0.97 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    // Bring the new form into view once it has rendered.
    requestAnimationFrame(() =>
      section?.querySelector(".rsvp-form")?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    );
  });

  return (
    <section id="rsvp" ref={scope} className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="rsvp-card mx-auto max-w-3xl">
        {/* Roof, so the whole card reads as the party house */}
        <div className="relative -mb-[3px]" aria-hidden>
          <svg viewBox="0 0 600 130" preserveAspectRatio="none" className="block h-24 w-full sm:h-32">
            <path d="M6 126 L300 6 L594 126 Z" fill="#e8392e" stroke="#191b24" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {/* Round attic window, kept round however wide the roof stretches */}
          <span className="rsvp-attic absolute top-[62%] left-1/2 size-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-[#ffe58a] sm:size-11" />
        </div>

        <div className="block-card relative rounded-t-none px-5 py-8 text-center sm:p-14">
          {/* House-number plaque */}
          <div className="rsvp-trophy mx-auto mb-6 flex h-14 w-fit items-center justify-center rounded-xl border-[3px] border-ink bg-[#1f6fd1] px-5 font-display text-3xl text-white shadow-[0_4px_0_0_var(--color-ink)] sm:h-16 sm:text-4xl">
            No. {party.age}
          </div>

          <p className="mb-3 text-xs font-extrabold tracking-[0.18em] text-sky uppercase sm:text-sm sm:tracking-[0.2em]">
            <Suspense fallback="Your house is ready">
              <Kicker guestName={guestName} />
            </Suspense>
          </p>
          <h2 className="font-display text-[2rem] leading-tight sm:text-5xl">Moving in for the party?</h2>
          <p className="mx-auto mt-4 max-w-md text-base text-ink/65 sm:text-lg">
            Please let us know by <strong className="text-ink">{party.rsvpBy}</strong> so we can save
            you a spot (and a slice of cake).
          </p>

          {/* Full-width and stacked on phones, side by side from small tablets up */}
          <div className="mx-auto mt-8 grid max-w-sm gap-3 sm:mt-9 sm:flex sm:max-w-none sm:justify-center sm:gap-4">
            <button
              type="button"
              onClick={handleAccept}
              disabled={accepted}
              className="block-btn bg-grass text-white disabled:cursor-default"
            >
              {accepted ? "Key Claimed!" : "Claim My House Key"}
            </button>
            <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="block-btn bg-white">
              Add to Calendar
            </a>
          </div>

          <div aria-live="polite" className="mx-auto max-w-lg">
            {accepted &&
              (guestName ? (
                <Suspense fallback={null}>
                  <RsvpFormForGuest guestName={guestName} />
                </Suspense>
              ) : (
                <RsvpForm defaultName="" />
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
