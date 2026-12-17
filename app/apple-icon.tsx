import { ImageResponse } from "next/og";

/** Home-screen icon for iPhone/iPad when the invitation is saved. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #2f9bff, #9ad6ff)",
        }}
      >
        <div
          style={{
            width: 104,
            height: 104,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#e8392e",
            border: "8px solid #191b24",
            borderRadius: 22,
            transform: "rotate(12deg)",
          }}
        >
          <div style={{ width: 32, height: 32, border: "7px solid #fff", borderRadius: 6 }} />
        </div>
      </div>
    ),
    size,
  );
}
