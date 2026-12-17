"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { burstBricks } from "../../_lib/confetti";
import { party } from "../../_lib/party";
import { useBestScore } from "../../_hooks/useBestScore";
import { GameFrame, GameOverlay } from "./GameFrame";

const PHOTOS = [party.photo, ...party.gallery].slice(0, 6);

type Card = { key: string; photo: number };

/** Two of each photo, in order. Shuffled only when a round starts. */
const ORDERED: Card[] = PHOTOS.flatMap((_, photo) => [
  { key: `${photo}a`, photo },
  { key: `${photo}b`, photo },
]);

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Memory game: flip two cards at a time and find every pair of photos. */
export function PhotoMatch() {
  const [deck, setDeck] = useState(ORDERED);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<ReadonlySet<number>>(new Set());
  const [moves, setMoves] = useState(0);
  const [status, setStatus] = useState<"idle" | "playing" | "won">("idle");
  const [newBest, setNewBest] = useState(false);
  const [best, submitBest] = useBestScore("photo-match", true);
  const board = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function start() {
    window.clearTimeout(timer.current);
    setDeck(shuffle(ORDERED));
    setOpen([]);
    setMatched(new Set());
    setMoves(0);
    setNewBest(false);
    setStatus("playing");
  }

  function flip(index: number) {
    const card = deck[index];
    if (status !== "playing" || open.length === 2 || open.includes(index) || matched.has(card.photo)) return;

    if (open.length === 0) {
      setOpen([index]);
      return;
    }

    const first = deck[open[0]];
    const madeMoves = moves + 1;
    setMoves(madeMoves);

    if (first.photo !== card.photo) {
      setOpen([open[0], index]);
      timer.current = window.setTimeout(() => setOpen([]), 850);
      return;
    }

    const nowMatched = new Set(matched).add(card.photo);
    setMatched(nowMatched);
    setOpen([]);
    if (nowMatched.size === PHOTOS.length) {
      timer.current = window.setTimeout(() => {
        const isBest = submitBest(madeMoves);
        setNewBest(isBest);
        setStatus("won");
        if (board.current) burstBricks(board.current);
      }, 600);
    }
  }

  return (
    <GameFrame
      stats={[
        { label: "Pairs", value: `${matched.size}/${PHOTOS.length}` },
        { label: "Moves", value: moves },
        { label: "Best", value: best ?? "--" },
      ]}
    >
      <div ref={board} className="town-map grid grid-cols-4 gap-2 p-2.5 sm:gap-2.5 sm:p-3">
        {deck.map((card, i) => {
          const faceUp = open.includes(i) || matched.has(card.photo);
          const photo = PHOTOS[card.photo];
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => flip(i)}
              disabled={status !== "playing" || matched.has(card.photo)}
              aria-label={faceUp ? photo.alt : `Card ${i + 1}, face down`}
              className="aspect-[3/4] rounded-xl perspective-[700px] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span
                className={`relative block size-full transition-transform duration-500 transform-3d motion-reduce:transition-none ${
                  faceUp ? "rotate-y-180" : ""
                }`}
              >
                {/* Back: a blue toy brick */}
                <span className="toy-block absolute inset-0 flex items-center justify-center bg-sky backface-hidden">
                  <span className="font-display text-3xl text-white [text-shadow:0_3px_0_var(--color-ink)]">?</span>
                </span>
                {/* Front: the photo */}
                <span
                  className={`absolute inset-0 overflow-hidden rounded-[0.65rem] border-[3px] bg-white rotate-y-180 backface-hidden ${
                    matched.has(card.photo) ? "border-grass" : "border-ink"
                  }`}
                >
                  <Image src={photo.src} alt="" fill sizes="(min-width: 640px) 180px, 25vw" className="object-cover" />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {status === "idle" && (
        <GameOverlay title="Photo Match" action="Start" onAction={start}>
          Flip two cards at a time and find every pair of {party.celebrant}&apos;s photos in as few moves as you can.
        </GameOverlay>
      )}
      {status === "won" && (
        <GameOverlay title={newBest ? "New record!" : "All matched!"} action="Play again" onAction={start}>
          You found all {PHOTOS.length} pairs in <strong className="text-ink">{moves} moves</strong>.
        </GameOverlay>
      )}
    </GameFrame>
  );
}
