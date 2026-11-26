import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Dan Coelho — Desenvolvimento web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 76, justifyContent: "center", background: "#0b1017", color: "#f1f5fa", borderLeft: "12px solid #72e5ff" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 34, color: "#72e5ff" }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", background: "#132c36", width: 64, height: 64, borderRadius: 14 }}>{">_"}</div>
        {profile.brand}
      </div>
      <div style={{ display: "flex", fontSize: 70, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000, marginTop: 36 }}>{profile.headline}</div>
      <div style={{ display: "flex", fontSize: 28, color: "#aab8c8", marginTop: 30 }}>Sites, landing pages, sistemas web e integrações.</div>
    </div>,
    size,
  );
}
