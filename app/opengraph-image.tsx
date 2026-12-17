import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { ordinal, party } from "./_lib/party";
import { share } from "./_lib/site";

/*
 * The picture chat apps show when the invitation link is shared.
 * Rendered once at build time.
 */

export const alt = share.imageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#191b24";
const assets = join(process.cwd(), "app/_assets");

// Read at module load (build time) so the image can be prerendered.
const [font, photo] = await Promise.all([
  readFile(join(assets, "LilitaOne-Regular.ttf")),
  readFile(join(assets, "og-photo.jpg")),
]);
const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

export default async function OpenGraphImage() {

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(180deg, #2f9bff 0%, #63bbff 60%, #bfe6ff 100%)",
          fontFamily: "Lilita One",
          color: INK,
        }}
      >
        {/* Left: the invitation text */}
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 0 0 64px", width: 720 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              background: "#ffc21a",
              border: `5px solid ${INK}`,
              borderRadius: 18,
              padding: "6px 22px",
              fontSize: 34,
              boxShadow: `0 6px 0 ${INK}`,
              transform: "rotate(-3deg)",
            }}
          >
            Level {party.age} Unlocked!
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 104,
              lineHeight: 1,
              color: "#fff",
              textShadow: `0 7px 0 ${INK}, 4px 0 0 ${INK}, -4px 0 0 ${INK}, 0 -4px 0 ${INK}`,
            }}
          >
            You&apos;re Invited!
          </div>

          <div style={{ display: "flex", marginTop: 18, fontSize: 58, lineHeight: 1.05 }}>
            {party.celebrant}&apos;s {ordinal(party.age)} Birthday
          </div>

          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 32, gap: 6 }}>
            <div style={{ display: "flex" }}>{party.dateLabel}</div>
            <div style={{ display: "flex" }}>
              {party.timeLabel} · {party.address}
            </div>
          </div>
        </div>

        {/* Right: photo "player card" */}
        <div
          style={{
            position: "absolute",
            right: 70,
            top: 40,
            display: "flex",
            flexDirection: "column",
            background: "#fff",
            border: `6px solid ${INK}`,
            borderRadius: 26,
            padding: 14,
            boxShadow: `0 10px 0 ${INK}`,
            transform: "rotate(3deg)",
          }}
        >
          <img
            src={photoSrc}
            alt=""
            width={330}
            height={400}
            style={{ objectFit: "cover", objectPosition: "top", borderRadius: 16, border: `5px solid ${INK}` }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, fontSize: 40 }}>
            <span>{party.celebrant}</span>
            <span
              style={{
                background: "#ffc21a",
                border: `4px solid ${INK}`,
                borderRadius: 12,
                padding: "0 12px",
                fontSize: 30,
              }}
            >
              Lv.{party.age}
            </span>
          </div>
        </div>

        {/* Road along the bottom */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 58,
            display: "flex",
            alignItems: "center",
            background: "#3d4250",
            borderTop: `5px solid ${INK}`,
            backgroundImage: "linear-gradient(90deg, #ffd23f 50%, transparent 50%)",
            backgroundSize: "80px 6px",
            backgroundRepeat: "repeat-x",
            backgroundPosition: "0 26px",
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Lilita One", data: font, style: "normal", weight: 400 }],
    },
  );
}
