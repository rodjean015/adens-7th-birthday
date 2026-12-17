import type { Wish } from "../_lib/party";
import { Car } from "./town/Car";

const INK = "#191b24";
const stroke = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const };

function LegoBrick() {
  return (
    <svg viewBox="0 0 64 52" aria-hidden>
      <g {...stroke}>
        {[10, 26, 42].map((x) => (
          <rect key={x} x={x} y="6" width="12" height="10" rx="2" fill="#ff6b5e" />
        ))}
        <rect x="4" y="14" width="56" height="34" rx="4" fill="#e8392e" />
      </g>
      <rect x="10" y="20" width="44" height="5" rx="2.5" fill="#fff" opacity="0.35" />
    </svg>
  );
}

function ClayTub() {
  return (
    <svg viewBox="0 0 64 56" aria-hidden>
      <g {...stroke}>
        <path d="M20 20 C18 8 32 2 36 12 C44 4 52 14 44 20 Z" fill="#ffc21a" />
        <path d="M10 20 H54 L50 52 H14 Z" fill="#7b5cff" />
        <rect x="6" y="16" width="52" height="8" rx="3" fill="#a68cff" />
      </g>
      <rect x="20" y="32" width="24" height="10" rx="3" fill="#fff" opacity="0.85" />
    </svg>
  );
}

function GiftBox() {
  return (
    <svg viewBox="0 0 64 60" aria-hidden>
      <g {...stroke}>
        <path d="M32 18 C22 4 10 10 18 18 M32 18 C42 4 54 10 46 18" fill="none" />
        <rect x="8" y="28" width="48" height="28" fill="#ffc21a" />
        <rect x="4" y="18" width="56" height="12" rx="2" fill="#ffd95e" />
        <rect x="27" y="18" width="10" height="38" fill="#e8392e" />
      </g>
    </svg>
  );
}

/** Picks the illustration for a wishlist item. */
export function WishIcon({ icon }: { icon: Wish["icon"] }) {
  switch (icon) {
    case "lego":
      return <LegoBrick />;
    case "clay":
      return <ClayTub />;
    case "car":
      return <Car color="#1f9bff" />;
    case "gift":
      return <GiftBox />;
  }
}
