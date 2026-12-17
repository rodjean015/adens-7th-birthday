import { ordinal, party } from "../_lib/party";

export function Footer() {
  return (
    <footer className="border-t-[3px] border-ink bg-[#3d4250] text-center text-white">
      <div className="town-road h-10 border-b-[3px] border-ink" aria-hidden />
      <div className="px-6 py-10">
        <p className="font-display text-2xl">See you in town!</p>
        <p className="mt-2 text-sm font-semibold text-white/60">
          {party.celebrant}&apos;s {ordinal(party.age)} birthday · {party.dateLabel} · {party.venue}
        </p>
      </div>
    </footer>
  );
}
