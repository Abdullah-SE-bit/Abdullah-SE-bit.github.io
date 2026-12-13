import { ImageResponse } from "next/og";
import { profile } from "@/content/portfolio";
import { markCut, markFace, markFacets, markViewBox } from "./brand-mark";

export const socialSize = { width: 1200, height: 630 };

export function socialImage(title: string, subtitle: string) {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "52px 64px 62px",
      backgroundColor: "#121212", backgroundImage: "linear-gradient(135deg, #242424, #121212 72%)",
      color: "#e0e0e0", fontFamily: "sans-serif",
    }}>
      <div style={{ display: "flex", paddingBottom: 30, borderBottom: "1px solid #3f3f3f" }}>
        <svg width="54" height="47" viewBox={markViewBox}>
          <path d={markFace} fill="#ff6b00" fillRule="evenodd" />
          <path d={markFacets} fill="#ffebe0" />
          <path d={markCut} fill="#cc5200" />
        </svg>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", fontSize: 80, fontWeight: 750, lineHeight: 1.03, letterSpacing: -4, maxWidth: 950 }}>{title}</div>
        <div style={{ display: "flex", color: "#b8b8b8", fontSize: 30 }}>{subtitle}</div>
      </div>
      <div style={{ display: "flex", color: "#ffebe0", borderTop: "2px solid #595959", paddingTop: 20, fontSize: 20 }}>
        {title === profile.name ? profile.location : profile.name}
      </div>
    </div>,
    socialSize,
  );
}
