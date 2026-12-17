import type { Metadata } from "next";
import { GuestLinks } from "../_components/GuestLinks";
import { guestPath, guests } from "../_lib/guests";
import { ordinal, party } from "../_lib/party";

export const metadata: Metadata = {
  title: `Guest links · ${party.celebrant}'s Birthday`,
  robots: { index: false, follow: false },
};

/** Host-only helper: every guest's personal link, ready to send one by one. */
export default function GuestsPage() {
  const list = guests.map((g) => ({ name: g.name, path: guestPath(g) }));

  return (
    <main className="baseplate min-h-svh bg-ink px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 text-center text-white">
          <p className="mb-3 inline-block rounded-md border-[3px] border-white bg-brick px-3 py-1 text-xs font-extrabold tracking-[0.2em] uppercase">
            Host only
          </p>
          <h1 className="font-display text-4xl sm:text-5xl">Send the invites</h1>
          <p className="mt-3 text-white/70">
            Each guest gets a personal link to {party.celebrant}&apos;s {ordinal(party.age)} birthday that greets
            them by name. Tap <strong className="text-white">Share</strong> to send it in Messenger, or{" "}
            <strong className="text-white">Copy</strong> to paste it anywhere.
          </p>
        </header>

        <GuestLinks guests={list} />
      </div>
    </main>
  );
}
