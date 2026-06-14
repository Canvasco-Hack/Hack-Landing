import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "HackOverflow 4.0 — 3-Day National Level Hackathon";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0F0F0F",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 36, letterSpacing: 6, color: "#E85D24", textTransform: "uppercase" }}>
          National Level Hackathon
        </div>
        <div style={{ display: "flex", marginTop: 12, fontSize: 110, fontWeight: 900 }}>
          <span>Hack</span>
          <span style={{ color: "#FCB216" }}>Overflow</span>
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, color: "#E85D24" }}>4.0</div>
        <div style={{ marginTop: 16, fontSize: 30, color: "#B0B0B0" }}>
          11–13 March 2026 · PHCET, Rasayani
        </div>
      </div>
    ),
    size,
  );
}
