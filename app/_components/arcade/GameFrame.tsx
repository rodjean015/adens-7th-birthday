import type { ReactNode } from "react";

type Stat = { label: string; value: ReactNode };

/** Score bar above the play area. The play area is the positioned parent for overlays. */
export function GameFrame({ stats, children }: { stats: Stat[]; children: ReactNode }) {
  return (
    // In landscape full screen (see Arcade) the scores sit beside the play area.
    <div className="group-data-[full=true]/cab:short-landscape:flex group-data-[full=true]/cab:short-landscape:gap-3">
      <dl
        className="mb-3 grid auto-cols-fr grid-flow-col gap-2 group-data-[full=true]/cab:short-landscape:mb-0 group-data-[full=true]/cab:short-landscape:w-24 group-data-[full=true]/cab:short-landscape:auto-rows-min group-data-[full=true]/cab:short-landscape:grid-flow-row"
        aria-live="off"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-lg border-2 border-white/15 bg-white/5 px-2 py-1.5 text-center">
            <dt className="text-[10px] font-extrabold tracking-widest text-white/55 uppercase">{stat.label}</dt>
            <dd className="font-display text-xl leading-tight text-gold tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <div className="relative overflow-hidden rounded-xl border-[3px] border-ink bg-cloud group-data-[full=true]/cab:short-landscape:w-[calc((100dvh-48px)*0.75)] group-data-[full=true]/cab:short-landscape:shrink-0">
        {children}
      </div>
    </div>
  );
}

type OverlayProps = {
  title: string;
  children: ReactNode;
  action: string;
  onAction: () => void;
};

/** Start / game-over card shown over the play area. */
export function GameOverlay({ title, children, action, onAction }: OverlayProps) {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px]">
      <div className="block-card w-full max-w-[280px] p-5 text-center" role="status">
        <p className="font-display text-3xl">{title}</p>
        <div className="mt-2 text-sm font-semibold text-ink/70">{children}</div>
        <button type="button" onClick={onAction} className="block-btn mt-5 w-full bg-grass text-white">
          {action}
        </button>
      </div>
    </div>
  );
}
