const INK = "#191b24";
const GLASS = "#bfe6ff";

function Wheel({ cx }: { cx: number }) {
  return (
    <g className="car-wheel">
      <circle cx={cx} cy="44" r="9" fill={INK} />
      <circle cx={cx} cy="44" r="4" fill="#d6d9e0" />
      <line x1={cx} y1="37" x2={cx} y2="51" stroke="#d6d9e0" strokeWidth="2" />
    </g>
  );
}

/** A little hatchback. Faces right; flip it with CSS to drive left. */
export function Car({ color, className }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 122 56" className={className} aria-hidden>
      <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
        <path d="M6 40 V28 Q8 22 20 22 H34 L46 8 H84 L98 22 L108 24 Q116 26 116 34 V40 Z" fill={color} />
        <path d="M50 12 H64 V22 H40 Z" fill={GLASS} />
        <path d="M68 12 H82 L92 22 H68 Z" fill={GLASS} />
        <rect x="108" y="28" width="8" height="5" fill="#ffe58a" />
      </g>
      <Wheel cx={30} />
      <Wheel cx={92} />
    </svg>
  );
}
