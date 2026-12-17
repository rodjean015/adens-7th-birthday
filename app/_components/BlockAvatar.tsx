import { party } from "../_lib/party";

/**
 * A blocky party avatar drawn entirely with divs.
 * Class names prefixed `avatar-` are animation targets for the parent.
 */
export function BlockAvatar({ showTag = true }: { showTag?: boolean }) {
  return (
    <div className="avatar relative h-[340px] w-[220px]" aria-hidden>
      {/* Name tag, game style */}
      {showTag && (
      <div className="avatar-tag absolute -top-12 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-lg bg-ink/80 px-3 py-1 text-sm font-extrabold text-white">
        {party.celebrant}
        <span className="rounded bg-gold px-1.5 text-xs text-ink">Lv.{party.age}</span>
      </div>
      )}

      {/* Party hat */}
      <div
        className="avatar-hat absolute top-0 left-[82px] h-[62px] w-[56px] origin-bottom bg-brick"
        style={{
          clipPath: "polygon(50% 0, 100% 100%, 0 100%)",
          backgroundImage:
            "repeating-linear-gradient(135deg, transparent 0 10px, rgb(255 255 255 / 0.55) 10px 18px)",
        }}
      />
      <div className="avatar-hat-pom absolute -top-2 left-[102px] size-4 rounded-full border-[3px] border-ink bg-gold" />

      {/* Head */}
      <div className="avatar-head toy-block absolute top-[56px] left-[60px] h-[92px] w-[100px] bg-gold">
        <div className="absolute top-7 left-6 h-4 w-3 rounded-sm bg-ink" />
        <div className="avatar-eye absolute top-7 right-6 h-4 w-3 origin-center rounded-sm bg-ink" />
        <div className="absolute top-[46px] left-1/2 h-4 w-10 -translate-x-1/2 rounded-b-full border-x-[3px] border-b-[3px] border-ink" />
      </div>

      {/* Arms */}
      <div className="toy-block absolute top-[152px] left-0 h-[100px] w-[44px] bg-gold" />
      <div className="avatar-arm toy-block absolute top-[152px] left-[176px] h-[100px] w-[44px] bg-gold" />

      {/* Torso */}
      <div className="toy-block absolute top-[152px] left-[48px] flex h-[104px] w-[124px] items-center justify-center bg-sky">
        <span className="title-3d font-display text-5xl [-webkit-text-stroke-width:2px] [text-shadow:0_3px_0_var(--color-ink)]">
          {party.age}
        </span>
      </div>

      {/* Legs */}
      <div className="toy-block absolute top-[260px] left-[48px] h-[64px] w-[60px] bg-grass" />
      <div className="toy-block absolute top-[260px] left-[112px] h-[64px] w-[60px] bg-grass" />

      {/* Ground shadow */}
      <div className="avatar-shadow absolute -bottom-3 left-1/2 h-4 w-40 -translate-x-1/2 rounded-[50%] bg-ink/25" />
    </div>
  );
}
