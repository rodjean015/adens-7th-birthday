import { party } from "../../_lib/party";

/** Green roadside "welcome to town" sign. */
export function WelcomeSign({ className = "" }: { className?: string }) {
  return (
    <div className={`town-sign relative flex flex-col items-center ${className}`} aria-hidden>
      <div className="rounded-xl border-[3px] border-ink bg-[#1f8f4e] p-1.5 shadow-[0_4px_0_0_var(--color-ink)]">
        <div className="rounded-lg border-2 border-white/90 px-4 py-2 text-center text-white">
          <p className="text-[10px] font-extrabold tracking-[0.25em] uppercase">Welcome to</p>
          <p className="font-display text-xl leading-tight whitespace-nowrap">{party.celebrant}&apos;s Town</p>
          <p className="text-[10px] font-bold tracking-wider text-white/80 uppercase">Pop. {party.age} + you</p>
        </div>
      </div>
      <div className="flex w-full justify-around px-6">
        <span className="h-14 w-2.5 border-x-[3px] border-ink bg-[#c9ccd6]" />
        <span className="h-14 w-2.5 border-x-[3px] border-ink bg-[#c9ccd6]" />
      </div>
    </div>
  );
}
