const INK = "#191b24";
const LEAF = "#2fbf5a";
/** Leaf angles, in degrees, fanned around the top of the trunk. */
const LEAVES = [-165, -130, -95, -55, -15];

export function PalmTree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 180" className={className} aria-hidden>
      <path d="M52 180 C46 140 56 100 50 56" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
      <path d="M52 180 C46 140 56 100 50 56" fill="none" stroke="#a0662f" strokeWidth="9" strokeLinecap="round" />
      <g className="palm-fronds">
        {LEAVES.map((angle) => (
          <ellipse
            key={angle}
            cx="80"
            cy="56"
            rx="32"
            ry="10"
            fill={LEAF}
            stroke={INK}
            strokeWidth="3"
            transform={`rotate(${angle} 50 56)`}
          />
        ))}
        <circle cx="44" cy="62" r="6" fill="#7a4a1d" stroke={INK} strokeWidth="3" />
        <circle cx="56" cy="64" r="6" fill="#7a4a1d" stroke={INK} strokeWidth="3" />
      </g>
    </svg>
  );
}
