const INK = "#191b24";

/** Wheel hub, in SVG units. The scene spins the wheel around this point. */
export const FERRIS_HUB = { x: 130, y: 118 };
const RADIUS = 98;
const GONDOLA_COLORS = ["#e8392e", "#ffc21a", "#1f9bff", "#22b45a", "#7b5cff", "#ff6fb5", "#ff8a1f", "#1fc7c7"];

/** Rounded so server and browser print identical attribute values. */
const round = (n: number) => Math.round(n * 100) / 100;

const onRim = (count: number, radius: number) =>
  Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return { x: round(FERRIS_HUB.x + Math.cos(a) * radius), y: round(FERRIS_HUB.y + Math.sin(a) * radius) };
  });

const GONDOLAS = onRim(GONDOLA_COLORS.length, RADIUS);
const LIGHTS = onRim(24, RADIUS);

/**
 * A Ferris wheel. `ferris-wheel` turns around FERRIS_HUB; each
 * `ferris-gondola` hangs from the point in its data attributes so the
 * scene can counter-rotate it and keep it upright.
 */
export function FerrisWheel({ className }: { className?: string }) {
  const { x: cx, y: cy } = FERRIS_HUB;
  return (
    <svg viewBox="0 0 260 300" className={className} aria-hidden>
      {/* A-frame legs */}
      <path d={`M${cx} ${cy}L52 292M${cx} ${cy}L208 292`} stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d={`M${cx} ${cy}L52 292M${cx} ${cy}L208 292`} stroke="#e9ecf2" strokeWidth="4" strokeLinecap="round" />
      <rect x="34" y="286" width="192" height="12" rx="3" fill="#3b4252" stroke={INK} strokeWidth="3" />

      <g className="ferris-wheel">
        {GONDOLAS.map((p, i) => (
          <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={INK} strokeWidth="2.5" />
        ))}
        <circle cx={cx} cy={cy} r={RADIUS} fill="none" stroke={INK} strokeWidth="10" />
        <circle cx={cx} cy={cy} r={RADIUS} fill="none" stroke="#ff6fb5" strokeWidth="5" />
        <circle cx={cx} cy={cy} r={RADIUS - 16} fill="none" stroke={INK} strokeWidth="2" />
        {LIGHTS.map((p, i) => (
          <circle key={i} className="ferris-light" cx={p.x} cy={p.y} r="2" fill="#fff6c2" />
        ))}
        {GONDOLAS.map((p, i) => (
          <g key={i} className="ferris-gondola" data-x={p.x} data-y={p.y}>
            <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + 9} stroke={INK} strokeWidth="2.5" />
            <rect x={p.x - 12} y={p.y + 8} width="24" height="19" rx="6" fill={GONDOLA_COLORS[i]} stroke={INK} strokeWidth="2.5" />
            <rect x={p.x - 8} y={p.y + 12} width="16" height="6" rx="2" fill="#bfe6ff" stroke={INK} strokeWidth="1.5" />
          </g>
        ))}
      </g>

      <circle cx={cx} cy={cy} r="10" fill="#ffc21a" stroke={INK} strokeWidth="3" />
    </svg>
  );
}
