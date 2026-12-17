type HouseProps = {
  variant: "modern" | "cottage";
  wall: string;
  roof: string;
  accent: string;
  className?: string;
};

const INK = "#191b24";
const GLASS = "#ffe58a";

/**
 * A suburban house drawn in the chunky outlined style of the page.
 * Windows carry `town-window` so the scene can make them glow.
 */
export function House({ variant, wall, roof, accent, className }: HouseProps) {
  const stroke = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };

  if (variant === "modern") {
    return (
      <svg viewBox="0 0 160 150" className={className} aria-hidden>
        <g {...stroke}>
          {/* Upper floor */}
          <rect x="60" y="14" width="88" height="40" fill={accent} />
          <rect x="52" y="6" width="104" height="10" rx="2" fill={roof} />
          <rect className="town-window" x="72" y="24" width="30" height="20" fill={GLASS} />
          <rect className="town-window" x="110" y="24" width="30" height="20" fill={GLASS} />
          {/* Ground floor */}
          <rect x="8" y="54" width="144" height="94" fill={wall} />
          <rect x="0" y="46" width="160" height="12" rx="2" fill={roof} />
          <rect className="town-window" x="20" y="72" width="56" height="40" fill={GLASS} />
          <line x1="48" y1="72" x2="48" y2="112" />
          <rect x="92" y="90" width="26" height="58" fill={roof} />
          <rect className="town-window" x="126" y="72" width="18" height="24" fill={GLASS} />
        </g>
        <circle cx="112" cy="120" r="2.5" fill={INK} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 140 150" className={className} aria-hidden>
      <g {...stroke}>
        <rect x="96" y="18" width="16" height="30" fill={accent} />
        <path d="M2 62 L70 8 L138 62 Z" fill={roof} />
        <rect x="12" y="60" width="116" height="88" fill={wall} />
        <circle className="town-window" cx="70" cy="40" r="9" fill={GLASS} />
        <rect className="town-window" x="24" y="76" width="30" height="26" fill={GLASS} />
        <rect className="town-window" x="86" y="76" width="30" height="26" fill={GLASS} />
        <rect x="56" y="104" width="28" height="44" fill={accent} />
      </g>
      <circle cx="78" cy="128" r="2.5" fill={INK} />
    </svg>
  );
}
