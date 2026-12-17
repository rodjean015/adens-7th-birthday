"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { burstBricks } from "../../_lib/confetti";
import { useBestScore } from "../../_hooks/useBestScore";
import { GameFrame, GameOverlay } from "./GameFrame";
import {
  INK,
  block,
  drawPopups,
  pick,
  puff,
  rand,
  setupCanvas,
  toLocal,
  updatePopups,
  useGameLoop,
  type Popup,
} from "./canvas";

const W = 360;
const H = 480;
const DURATION = 30;
const LIVES = 3;
const TRUCK_W = 78;
const ROAD_TOP = H - 44;
const BED_TOP = H - 70;
const BODY_BOTTOM = H - 40;
const GIFT_COLORS = ["#e8392e", "#1f9bff", "#22b45a", "#7b5cff", "#ff6fb5"];
const CLOUDS: [number, number, number][] = [
  [70, 70, 1.1],
  [250, 120, 0.9],
  [160, 220, 0.7],
];

type Kind = "gift" | "star" | "storm";
type Item = { x: number; y: number; vy: number; kind: Kind; color: string; spin: number };
type Game = {
  x: number;
  target: number;
  steer: number;
  items: Item[];
  popups: Popup[];
  spawnIn: number;
  elapsed: number;
  score: number;
  lives: number;
  over: boolean;
};

const newGame = (): Game => ({
  x: W / 2,
  target: W / 2,
  steer: 0,
  items: [],
  popups: [],
  spawnIn: 0.5,
  elapsed: 0,
  score: 0,
  lives: LIVES,
  over: false,
});

function spawn(level: number): Item {
  const roll = Math.random();
  const kind: Kind = roll < 0.12 + level * 0.06 ? "storm" : roll < 0.32 ? "star" : "gift";
  return { x: rand(22, W - 22), y: -24, vy: rand(130, 180) * level, kind, color: pick(GIFT_COLORS), spin: rand(0, 6) };
}

function step(g: Game, dt: number) {
  g.elapsed += dt;
  const level = 1 + g.elapsed / DURATION; // speeds up from 1x to 2x

  g.spawnIn -= dt;
  if (g.spawnIn <= 0) {
    g.items.push(spawn(level));
    g.spawnIn = rand(0.45, 0.8) / level;
  }

  g.target = Math.min(W - TRUCK_W / 2, Math.max(TRUCK_W / 2, g.target + g.steer * 380 * dt));
  g.x += (g.target - g.x) * Math.min(1, dt * 14);

  g.items = g.items.filter((item) => {
    item.y += item.vy * dt;
    item.spin += dt * 3;
    const caught = item.y > BED_TOP - 14 && item.y < BED_TOP + 16 && Math.abs(item.x - g.x) < TRUCK_W / 2 + 8;
    if (caught) {
      if (item.kind === "storm") {
        g.lives -= 1;
        g.popups.push({ x: item.x, y: BED_TOP - 30, text: "Oops!", color: "#bfc6d4", life: 0.9 });
      } else {
        const points = item.kind === "star" ? 3 : 1;
        g.score += points;
        g.popups.push({ x: item.x, y: BED_TOP - 30, text: `+${points}`, color: "#ffc21a", life: 0.8 });
      }
      return false;
    }
    return item.y < H + 30;
  });

  g.popups = updatePopups(g.popups, dt);
}

function drawScene(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#6fc1ff");
  sky.addColorStop(1, "#e3f4ff");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);
  for (const [x, y, s] of CLOUDS) puff(ctx, x, y, s, "rgb(255 255 255 / 0.85)");

  ctx.fillStyle = "#3fb86a";
  ctx.fillRect(0, ROAD_TOP - 14, W, 14);
  ctx.fillStyle = INK;
  ctx.fillRect(0, ROAD_TOP - 17, W, 3);
  ctx.fillStyle = "#3d4250";
  ctx.fillRect(0, ROAD_TOP, W, H - ROAD_TOP);
  ctx.fillStyle = "#ffd23f";
  for (let x = 8; x < W; x += 48) ctx.fillRect(x, H - 14, 26, 4);
}

function drawTruck(ctx: CanvasRenderingContext2D, x: number) {
  const left = x - TRUCK_W / 2;
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.lineJoin = "round";
  block(ctx, left + 48, BED_TOP - 24, 30, BODY_BOTTOM - BED_TOP + 24, [10, 12, 4, 4], "#e8392e"); // cab
  block(ctx, left + 54, BED_TOP - 18, 17, 14, 3, "#bfe6ff"); // window
  block(ctx, left, BED_TOP, 52, BODY_BOTTOM - BED_TOP, 4, "#e8392e"); // bed
  ctx.fillStyle = "#ffc21a";
  ctx.fillRect(left + 4, BED_TOP + 12, 44, 5);
  ctx.fillStyle = "#ffe58a";
  ctx.fillRect(left + 71, BODY_BOTTOM - 14, 5, 6);
  for (const wx of [left + 16, left + 62]) {
    ctx.beginPath();
    ctx.arc(wx, BODY_BOTTOM + 4, 10, 0, Math.PI * 2);
    ctx.fillStyle = INK;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(wx, BODY_BOTTOM + 4, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#c9ced8";
    ctx.fill();
  }
}

function drawGift(ctx: CanvasRenderingContext2D, item: Item) {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.rotate(Math.sin(item.spin) * 0.25);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(side * 6, -15, 6, 4, side * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = "#ffc21a";
    ctx.fill();
    ctx.stroke();
  }
  block(ctx, -14, -12, 28, 26, 4, item.color);
  ctx.fillStyle = "#ffc21a";
  ctx.fillRect(-3, -10.5, 6, 23);
  ctx.fillRect(-12.5, -1, 25, 5);
  ctx.restore();
}

function drawStar(ctx: CanvasRenderingContext2D, item: Item) {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.rotate(item.spin * 0.6);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 7.5 : 17;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fillStyle = "#ffc21a";
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawStorm(ctx: CanvasRenderingContext2D, item: Item) {
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.beginPath();
  ctx.moveTo(2, 4);
  ctx.lineTo(-6, 18);
  ctx.lineTo(1, 18);
  ctx.lineTo(-3, 30);
  ctx.lineTo(9, 13);
  ctx.lineTo(2, 13);
  ctx.closePath();
  ctx.fillStyle = "#ffd23f";
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  ctx.fill();
  ctx.stroke();
  puff(ctx, 0, -4, 0.8, "#5b6275", 2.5);
  ctx.restore();
}

function draw(ctx: CanvasRenderingContext2D, g: Game, font: string) {
  drawScene(ctx);
  for (const item of g.items) {
    if (item.kind === "gift") drawGift(ctx, item);
    else if (item.kind === "star") drawStar(ctx, item);
    else drawStorm(ctx, item);
  }
  drawTruck(ctx, g.x);
  drawPopups(ctx, g.popups, font);
}

/** Drive the pickup left and right to catch falling gifts. */
export function GiftCatcher() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ctx = useRef<CanvasRenderingContext2D | null>(null);
  const font = useRef("sans-serif");
  const game = useRef<Game>(newGame());
  const [status, setStatus] = useState<"idle" | "playing" | "over">("idle");
  const [hud, setHud] = useState({ score: 0, time: DURATION, lives: LIVES });
  const [newBest, setNewBest] = useState(false);
  const [best, submitBest] = useBestScore("gift-catcher");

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
    setHud((prev) =>
      prev.score === g.score && prev.time === time && prev.lives === g.lives ? prev : { score: g.score, time, lives: g.lives },
    );

    if (g.lives <= 0 || g.elapsed >= DURATION) {
      g.over = true;
      const isBest = g.score > 0 && submitBest(g.score);
      setNewBest(isBest);
      setStatus("over");
      if (isBest && canvas.current) burstBricks(canvas.current);
    }
  });

  function start() {
    game.current = newGame();
    setHud({ score: 0, time: DURATION, lives: LIVES });
    setNewBest(false);
    setStatus("playing");
    canvas.current?.focus({ preventScroll: true });
  }

  function aim(event: PointerEvent<HTMLCanvasElement>) {
    if (status !== "playing") return;
    game.current.target = toLocal(event, event.currentTarget, W, H).x;
  }

  function steer(event: KeyboardEvent<HTMLCanvasElement>, pressed: boolean) {
    const dir = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 }[event.key];
    if (dir === undefined || status !== "playing") return;
    event.preventDefault();
    if (pressed) game.current.steer = dir;
    else if (game.current.steer === dir) game.current.steer = 0;
  }

  return (
    <GameFrame
      stats={[
        { label: "Score", value: hud.score },
        { label: "Time", value: hud.time },
        { label: "Lives", value: <span className="text-brick">{"♥".repeat(Math.max(0, hud.lives)) || "–"}</span> },
        { label: "Best", value: best ?? "--" },
      ]}
    >
      <canvas
        ref={canvas}
        tabIndex={0}
        aria-label="Gift Catcher play area. Use the left and right arrow keys, or drag, to move the truck."
        onPointerDown={aim}
        onPointerMove={aim}
        onKeyDown={(e) => steer(e, true)}
        onKeyUp={(e) => steer(e, false)}
        className={`block aspect-[3/4] w-full font-display outline-none ${status === "playing" ? "touch-none" : ""}`}
      />

      {status === "idle" && (
        <GameOverlay title="Gift Catcher" action="Start" onAction={start}>
          Drag or use the arrow keys to drive the truck. Gifts are 1 point, stars are 3. Dodge the storm clouds!
        </GameOverlay>
      )}
      {status === "over" && (
        <GameOverlay
          title={newBest ? "New record!" : hud.lives <= 0 ? "Storm hit!" : "Time's up!"}
          action="Play again"
          onAction={start}
        >
          You scored <strong className="text-ink">{hud.score} points</strong>. Can you beat it?
        </GameOverlay>
      )}
    </GameFrame>
  );
}
