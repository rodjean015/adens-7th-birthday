const INK = "#191b24";

type Point = [number, number];
/** The track as cubic Bézier segments: start, control 1, control 2, end. */
const SEGMENTS: [Point, Point, Point, Point][] = [
  [[0, 196], [50, 196], [70, 36], [130, 36]],
  [[130, 36], [190, 36], [200, 160], [245, 160]],
  [[245, 160], [290, 160], [300, 70], [345, 70]],
  [[345, 70], [390, 70], [410, 196], [460, 196]],
];

const TRACK = `M0 196${SEGMENTS.map(([, a, b, c]) => `C${a} ${b} ${c}`).join("")}`;

const bezier = (p: number, a: number, b: number, q: number, t: number) =>
  (1 - t) ** 3 * p + 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3 * q;

/** Height of the track at `x` (each segment moves steadily rightwards). */
function trackY(x: number): number {
  const [p, a, b, q] = SEGMENTS.find(([start, , , end]) => x >= start[0] && x <= end[0])!;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (bezier(p[0], a[0], b[0], q[0], mid) < x) lo = mid;
    else hi = mid;
  }
  return Math.round(bezier(p[1], a[1], b[1], q[1], lo) * 10) / 10;
}

const SUPPORTS = Array.from({ length: 16 }, (_, i) => {
  const x = 18 + i * 28;
  return { x, top: trackY(x) };
});

/**
 * A roller coaster. The scene drives `coaster-train` along
 * `coaster-track`; without motion the train waits at the station.
 */
export function RollerCoaster({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 460 230" className={className} overflow="visible" aria-hidden>
      {/* Scaffolding */}
      {SUPPORTS.map(({ x, top }, i) => {
        const next = SUPPORTS[i + 1];
        return (
          <g key={x}>
            {next && <line x1={x} y1={top + 8} x2={next.x} y2={226} stroke={INK} strokeWidth="1.5" opacity="0.5" />}
            <line x1={x} y1={top} x2={x} y2={230} stroke={INK} strokeWidth="7" />
            <line x1={x} y1={top} x2={x} y2={230} stroke="#e9ecf2" strokeWidth="3" />
          </g>
        );
      })}

      {/* Track */}
      <path d={TRACK} fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <path className="coaster-track" d={TRACK} fill="none" stroke="#e8392e" strokeWidth="5" strokeLinecap="round" />
      <path d={TRACK} fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="3 9" />

      {/* Train, parked at the start of the track */}
      <g className="coaster-train">
        {[
          { x: 4, color: "#ffc21a" },
          { x: 27, color: "#1f9bff" },
        ].map(({ x, color }) => (
          <g key={x} stroke={INK} strokeWidth="2">
            <circle cx={x + 10} cy="175" r="4.5" fill="#f4c7a1" />
            <rect x={x} y="178" width="21" height="13" rx="4" fill={color} />
            <circle cx={x + 5} cy="192" r="2.5" fill={INK} />
            <circle cx={x + 16} cy="192" r="2.5" fill={INK} />
          </g>
        ))}
      </g>
    </svg>
  );
}
