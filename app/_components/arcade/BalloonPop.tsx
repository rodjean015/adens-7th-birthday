"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { burstBricks } from "../../_lib/confetti";
import { useBestScore } from "../../_hooks/useBestScore";
import { GameFrame, GameOverlay } from "./GameFrame";
import { INK, drawPopups, pick, rand, setupCanvas, toLocal, updatePopups, useGameLoop, type Popup } from "./canvas";

const W = 360;
const H = 480;
const DURATION = 30;
const COLORS = ["#e8392e", "#1f9bff", "#22b45a", "#7b5cff", "#ff6fb5", "#ff8a1f"];
const FLAGS = ["#e8392e", "#ffc21a", "#1f9bff", "#22b45a", "#7b5cff"];
/** Rooftops along the bottom: x, width, height, colour. */
const HOUSES: [number, number, number, string][] = [
  [-10, 80, 46, "#ffd9a8"],
  [64, 70, 64, "#bfe6ff"],
  [128, 92, 40, "#ffc2dc"],
  [214, 66, 58, "#d6f5c4"],
  [274, 96, 44, "#e5dcff"],
];

type Balloon = { x0: number; x: number; y: number; r: number; vy: number; color: string; gold: boolean; phase: number };
type Bit = { x: number; y: number; vx: number; vy: number; color: string; life: number };
type Game = {
  balloons: Balloon[];
  bits: Bit[];
  popups: Popup[];
  spawnIn: number;
  elapsed: number;
  score: number;
  over: boolean;
};

const newGame = (): Game => ({ balloons: [], bits: [], popups: [], spawnIn: 0, elapsed: 0, score: 0, over: false });

function spawn(level: number): Balloon {
  const r = rand(22, 30);
  const x0 = rand(r + 14, W - r - 14);
  const gold = Math.random() < 0.12;
  return { x0, x: x0, y: H + r * 2, r, vy: rand(60, 100) * level, color: gold ? "#ffc21a" : pick(COLORS), gold, phase: rand(0, 6) };
}

function step(g: Game, dt: number) {
  g.elapsed += dt;
  const level = 1 + g.elapsed / DURATION;

  g.spawnIn -= dt;
  if (g.spawnIn <= 0) {
    g.balloons.push(spawn(level));
    g.spawnIn = rand(0.35, 0.65) / level;
  }

  g.balloons = g.balloons.filter((b) => {
    b.y -= b.vy * dt;
    b.x = b.x0 + Math.sin(b.phase + g.elapsed * 1.8) * 14;
    return b.y > -b.r * 3;
  });

  g.bits = g.bits.filter((bit) => {
    bit.life -= dt;
    bit.vy += 600 * dt;
    bit.x += bit.vx * dt;
    bit.y += bit.vy * dt;
    return bit.life > 0;
  });

  g.popups = updatePopups(g.popups, dt);
}

/** Pops the frontmost balloon under the tap, if any. */
function pop(g: Game, x: number, y: number) {
  for (let i = g.balloons.length - 1; i >= 0; i--) {
    const b = g.balloons[i];
    // A little bigger than the balloon, so small fingers still hit it.
    if (Math.hypot(x - b.x, (y - b.y) * 0.85) > b.r * 1.25) continue;

    g.balloons.splice(i, 1);
    const points = b.gold ? 3 : 1;
    g.score += points;
    g.popups.push({ x: b.x, y: b.y, text: `+${points}`, color: b.gold ? "#ffc21a" : "#fff", life: 0.8 });
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      const speed = rand(120, 240);
      g.bits.push({ x: b.x, y: b.y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 80, color: b.color, life: rand(0.4, 0.7) });
    }
    return;
  }
}

function drawScene(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#ffc7e0");
  sky.addColorStop(1, "#fff1c2");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Party bunting along the top.
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.quadraticCurveTo(W / 2, 34, W, 14);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const x = 12 + i * 42;
    const t = x / W;
    const y = 14 + 40 * t * (1 - t); // follows the string
    ctx.beginPath();
    ctx.moveTo(x - 11, y);
    ctx.lineTo(x + 11, y);
    ctx.lineTo(x, y + 22);
    ctx.closePath();
    ctx.fillStyle = FLAGS[i % FLAGS.length];
    ctx.fill();
    ctx.stroke();
  }

  // Rooftops of the town.
  ctx.lineWidth = 3;
  for (const [x, w, h, color] of HOUSES) {
    const top = H - h;
    ctx.beginPath();
    ctx.rect(x, top, w, h + 4);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 6, top + 2);
    ctx.lineTo(x + w / 2, top - 26);
    ctx.lineTo(x + w + 6, top + 2);
    ctx.closePath();
    ctx.fillStyle = "#e8392e";
    ctx.fill();
    ctx.stroke();
  }
}

function drawBalloon(ctx: CanvasRenderingContext2D, b: Balloon) {
  const bottom = b.y + b.r * 1.18;
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.moveTo(b.x, bottom);
  ctx.bezierCurveTo(b.x - 8, bottom + 14, b.x + 8, bottom + 26, b.x - 2, bottom + 42);
  ctx.stroke();

  ctx.lineWidth = 2.5;
  ctx.fillStyle = b.color;
  ctx.beginPath();
  ctx.moveTo(b.x, bottom - 2);
  ctx.lineTo(b.x - 5, bottom + 6);
  ctx.lineTo(b.x + 5, bottom + 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(b.x, b.y, b.r, b.r * 1.18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(b.x - b.r * 0.38, b.y - b.r * 0.45, b.r * 0.18, b.r * 0.3, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = "rgb(255 255 255 / 0.6)";
  ctx.fill();

  if (b.gold) {
    ctx.fillStyle = INK;
    ctx.font = `bold ${Math.round(b.r * 0.8)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("★", b.x, b.y + 2);
    ctx.textBaseline = "alphabetic";
  }
}

function draw(ctx: CanvasRenderingContext2D, g: Game, font: string) {
  drawScene(ctx);
  for (const b of g.balloons) drawBalloon(ctx, b);
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  for (const bit of g.bits) {
    ctx.globalAlpha = Math.min(1, bit.life * 3);
    ctx.fillStyle = bit.color;
    ctx.fillRect(bit.x - 4, bit.y - 4, 8, 8);
    ctx.strokeRect(bit.x - 4, bit.y - 4, 8, 8);
  }
  ctx.globalAlpha = 1;
  drawPopups(ctx, g.popups, font);
}

/** Tap rising balloons before they float away. */
export function BalloonPop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ctx = useRef<CanvasRenderingContext2D | null>(null);
  const font = useRef("sans-serif");
  const game = useRef<Game>(newGame());
  const [status, setStatus] = useState<"idle" | "playing" | "over">("idle");
  const [hud, setHud] = useState({ score: 0, time: DURATION });
  const [newBest, setNewBest] = useState(false);
  const [best, submitBest] = useBestScore("balloon-pop");

  useEffect(() => {
    const el = canvas.current!;
    ctx.current = setupCanvas(el, W, H);
    font.current = getComputedStyle(el).fontFamily;
    draw(ctx.current, game.current, font.current);
  }, []);

  useGameLoop(status === "playing", (dt) => {
    const g = game.current;
    if (g.over || !ctx.current) return;
    step(g, dt);
    draw(ctx.current, g, font.current);

    const time = Math.max(0, Math.ceil(DURATION - g.elapsed));
    setHud((prev) => (prev.score === g.score && prev.time === time ? prev : { score: g.score, time }));

    if (g.elapsed >= DURATION) {
      g.over = true;
      const isBest = g.score > 0 && submitBest(g.score);
      setNewBest(isBest);
      setStatus("over");
      if (isBest && canvas.current) burstBricks(canvas.current);
    }
  });

  function start() {
    game.current = newGame();
    setHud({ score: 0, time: DURATION });
    setNewBest(false);
    setStatus("playing");
  }

  function tap(event: PointerEvent<HTMLCanvasElement>) {
    if (status !== "playing") return;
    const { x, y } = toLocal(event, event.currentTarget, W, H);
    pop(game.current, x, y);
  }

  return (
    <GameFrame
      stats={[
        { label: "Popped", value: hud.score },
        { label: "Time", value: hud.time },
        { label: "Best", value: best ?? "--" },
      ]}
    >
      <canvas
        ref={canvas}
        aria-label="Balloon Pop play area. Tap or click balloons to pop them."
        onPointerDown={tap}
        className={`block aspect-[3/4] w-full font-display select-none ${status === "playing" ? "touch-none" : ""}`}
      />

      {status === "idle" && (
        <GameOverlay title="Balloon Pop" action="Start" onAction={start}>
          Tap the balloons before they float away. Gold star balloons are worth 3 points!
        </GameOverlay>
      )}
      {status === "over" && (
        <GameOverlay title={newBest ? "New record!" : "Time's up!"} action="Play again" onAction={start}>
          You scored <strong className="text-ink">{hud.score} points</strong>. Can you beat it?
        </GameOverlay>
      )}
    </GameFrame>
  );
}
