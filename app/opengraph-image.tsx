import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { hero } from "@/data/profile";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f2f5f3",
          color: "#1d2a2f",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#55666b" }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: "#2f8a7d" }} />
          {site.availability.label}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: "#55666b" }}>{site.name}</div>
          <div style={{ fontSize: 76, lineHeight: 1.05, marginTop: 18, letterSpacing: -2 }}>{hero.headline[0]}</div>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontStyle: "italic", color: "#2f8a7d", letterSpacing: -2 }}>
            {hero.headline[1]}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#55666b" }}>
          <span>{site.role}</span>
          <span>Michigan State University</span>
        </div>
      </div>
    ),
    size,
  );
}
