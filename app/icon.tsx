import { ImageResponse } from "next/og";

/** Browser-tab icon: the red party brick. */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 46,
            height: 46,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#e8392e",
            border: "5px solid #191b24",
            borderRadius: 10,
            transform: "rotate(12deg)",
          }}
        >
          <div style={{ width: 14, height: 14, border: "4px solid #fff", borderRadius: 3 }} />
        </div>
      </div>
    ),
    size,
  );
}
