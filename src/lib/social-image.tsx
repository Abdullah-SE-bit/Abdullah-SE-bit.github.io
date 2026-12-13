import { ImageResponse } from "next/og";
import { profile } from "@/content/portfolio";
import { markCut, markFace, markFacets, markViewBox } from "./brand-mark";

export const socialSize = { width: 1200, height: 630 };

export function socialImage(title: string, subtitle: string) {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "52px 64px 62px",
      backgroundColor: "#1c102a", backgroundImage: "linear-gradient(135deg, #4b2457, #1c102a 72%)",
      color: "#fff5ee", fontFamily: "sans-serif",
    }}>
      <div style={{ display: "flex", paddingBottom: 30, borderBottom: "1px solid #81518e" }}>
        <svg width="54" height="47" viewBox={markViewBox}>
          <path d={markFace} fill="#ff78bd" fillRule="evenodd" />
          <path d={markFacets} fill="#ffe3b0" />
          <path d={markCut} fill="#ad78ef" />
        </svg>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", fontSize: 80, fontWeight: 750, lineHeight: 1.03, letterSpacing: -4, maxWidth: 950 }}>{title}</div>
        <div style={{ display: "flex", color: "#dec8e7", fontSize: 30 }}>{subtitle}</div>
      </div>
      <div style={{ display: "flex", color: "#ddfa79", borderTop: "2px solid #ddfa79", paddingTop: 20, fontSize: 20 }}>
        {title === profile.name ? profile.location : profile.name}
      </div>
    </div>,
    socialSize,
  );
}
