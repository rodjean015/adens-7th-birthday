import { gsap } from "./gsap";

const COLORS = ["#e8392e", "#1f9bff", "#22b45a", "#ffc21a", "#7b5cff", "#ffffff"];

/**
 * Bursts a shower of little bricks out of `origin`.
 * Pieces are created on a throwaway layer that removes itself when done.
 */
export function burstBricks(origin: HTMLElement, count = 48): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const { left, top, width, height } = origin.getBoundingClientRect();
  const layer = document.createElement("div");
  Object.assign(layer.style, {
    position: "fixed",
    inset: "0",
    pointerEvents: "none",
    overflow: "hidden",
    zIndex: "60",
  });
  document.body.appendChild(layer);

  const timeline = gsap.timeline({ onComplete: () => layer.remove() });
  const random = gsap.utils.random;

  for (let i = 0; i < count; i++) {
    const size = random(8, 16, 1);
    const piece = document.createElement("span");
    Object.assign(piece.style, {
      position: "absolute",
      left: `${left + width / 2}px`,
      top: `${top + height / 2}px`,
      width: `${size}px`,
      height: `${size}px`,
      background: COLORS[i % COLORS.length],
      border: "2px solid #191b24",
      borderRadius: "3px",
    });
    layer.appendChild(piece);

    timeline
      .to(
        piece,
        {
          x: random(-280, 280),
          y: random(-340, -120),
          rotation: random(-360, 360),
          duration: 0.7,
          ease: "power3.out",
        },
        0,
      )
      .to(
        piece,
        {
          y: `+=${random(360, 560)}`,
          rotation: `+=${random(-180, 180)}`,
          opacity: 0,
          duration: 1.2,
          ease: "power1.in",
        },
        0.6,
      );
  }
}
