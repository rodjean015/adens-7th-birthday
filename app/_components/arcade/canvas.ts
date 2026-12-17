import { useEffect, useEffectEvent, type RefObject } from "react";

export const INK = "#191b24";

export const rand = (min: number, max: number) => min + Math.random() * (max - min);
export const pick = <T>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

/**
 * Sizes a canvas for the screen's pixel density and returns a context
 * that draws in fixed logical units, so game maths never depends on
 * how big the canvas is shown.
 */
export function setupCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  // Match the pixels actually on screen (it grows in full screen), within reason.
  const shown = Math.max(1, canvas.clientWidth / width);
  const scale = Math.min((window.devicePixelRatio || 1) * shown, 4);
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  return ctx;
}

/**
 * Sets the canvas up now and again whenever its displayed size changes
 * (for example entering full screen), handing `onReady` a fresh context.
 */
export function useCanvas(
  ref: RefObject<HTMLCanvasElement | null>,
  width: number,
  height: number,
  onReady: (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => void,
) {
  const ready = useEffectEvent(onReady);
  useEffect(() => {
    const canvas = ref.current!;
    const observer = new ResizeObserver(() => ready(setupCanvas(canvas, width, height), canvas));
    observer.observe(canvas); // also fires once straight away
    return () => observer.disconnect();
  }, [ref, width, height]);
}

/** Converts a pointer position into the canvas's logical units. */
export function toLocal(
  event: { clientX: number; clientY: number },
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * width,
    y: ((event.clientY - rect.top) / rect.height) * height,
  };
}

/** Calls `frame` with the seconds since the last frame while `running`. */
export function useGameLoop(running: boolean, frame: (dt: number) => void) {
  const onFrame = useEffectEvent(frame);

  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let id = 0;
    const tick = (now: number) => {
      // Cap the step so a background tab doesn't teleport everything.
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      onFrame(dt);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running]);
}

/** "+1" style labels that float up and fade. */
export type Popup = { x: number; y: number; text: string; color: string; life: number };

export function updatePopups(popups: Popup[], dt: number) {
  for (const p of popups) {
    p.life -= dt;
    p.y -= 40 * dt;
  }
  return popups.filter((p) => p.life > 0);
}

export function drawPopups(ctx: CanvasRenderingContext2D, popups: Popup[], font: string) {
  ctx.save();
  ctx.font = `22px ${font}`;
  ctx.textAlign = "center";
  ctx.lineWidth = 4;
  ctx.strokeStyle = INK;
  for (const p of popups) {
    ctx.globalAlpha = Math.min(1, p.life * 2);
    ctx.strokeText(p.text, p.x, p.y);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, p.x, p.y);
  }
  ctx.restore();
}

/** Fills and outlines a rounded rectangle. */
export function block(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number | number[],
  fill: string,
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.stroke();
}

/** A puffy cloud from overlapping circles, outlined as one shape. */
export function puff(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  fill: string,
  outline?: number,
) {
  const circles: [number, number, number][] = [
    [-14, 2, 11],
    [0, -6, 14],
    [15, 1, 10],
    [3, 6, 11],
  ];
  const trace = (extra: number) => {
    ctx.beginPath();
    for (const [cx, cy, r] of circles) {
      ctx.moveTo(x + (cx + r + extra) * scale, y + cy * scale);
      ctx.arc(x + cx * scale, y + cy * scale, (r + extra) * scale, 0, Math.PI * 2);
    }
    ctx.fill();
  };
  if (outline) {
    ctx.fillStyle = INK;
    trace(outline);
  }
  ctx.fillStyle = fill;
  trace(0);
}
