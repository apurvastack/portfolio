import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} | ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80,
        background: "linear-gradient(135deg,#07070c 0%,#1a1033 100%)", color: "#ededf2" }}>
        <div style={{ fontSize: 28, color: "#22d3ee" }}>Portfolio</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 12, color: "#a78bfa" }}>{profile.name}</div>
        <div style={{ fontSize: 44, marginTop: 8 }}>{profile.role}</div>
        <div style={{ fontSize: 28, marginTop: 32, color: "#8b8b9a", maxWidth: 900 }}>
          0-to-1 products, AI-led automation and platform migrations in health insurance
        </div>
      </div>
    ),
    size,
  );
}
