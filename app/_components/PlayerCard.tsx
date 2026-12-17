import Image from "next/image";
import { party } from "../_lib/party";
import { BlockAvatar } from "./BlockAvatar";

/**
 * The celebrant's photo framed like a game profile card,
 * with a mini blocky avatar standing beside it.
 */
export function PlayerCard() {
  return (
    <div className="relative">
      <figure className="player-card block-card w-[220px] rotate-2 p-2.5 sm:w-[280px] sm:p-3 lg:w-[310px]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border-[3px] border-ink bg-sky">
          <Image
            src={party.photo.src}
            alt={party.photo.alt}
            fill
            preload
            sizes="(min-width: 1024px) 310px, (min-width: 640px) 280px, 220px"
            className="object-cover object-top"
          />
          <span className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-2.5 py-0.5 text-xs font-extrabold tracking-wider uppercase">
            <span className="size-2 rounded-full bg-grass" aria-hidden />
            Birthday player
          </span>
        </div>

        <figcaption className="flex items-center justify-between px-1 pt-3">
          <span className="font-display text-2xl sm:text-3xl">{party.celebrant}</span>
          <span className="player-level rounded-lg border-[3px] border-ink bg-gold px-2.5 font-display text-lg sm:text-xl">
            Lv.{party.age}
          </span>
        </figcaption>
      </figure>

      {/* Mini avatar sidekick, drawn at half size */}
      <div className="hero-sidekick absolute -bottom-8 -left-28 hidden h-[170px] w-[110px] sm:block">
        <div className="origin-top-left scale-50">
          <BlockAvatar showTag={false} />
        </div>
      </div>
    </div>
  );
}
