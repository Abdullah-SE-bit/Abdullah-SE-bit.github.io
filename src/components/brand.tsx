import { useId } from "react";
import { markCut, markFace, markFacets, markOutline, markViewBox } from "@/lib/brand-mark";

export function Brand({ className, intro = false }: { className?: string; intro?: boolean }) {
  const metal = useId();

  return (
    <svg className={["brand-mark", className].filter(Boolean).join(" ")} viewBox={markViewBox} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={metal} x1="18%" y1="0%" x2="80%" y2="100%">
          <stop stopColor="var(--peach)" />
          <stop offset=".32" stopColor="#ff9c59" />
          <stop offset=".62" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-hover)" />
        </linearGradient>
      </defs>
      <g className="brand-metal">
        <path d={markFace} fill={"url(#" + metal + ")"} fillRule="evenodd" stroke="var(--peach)" strokeOpacity=".65"
          strokeWidth=".7" strokeLinejoin="round" />
        <path d={markFacets} fill="var(--peach)" opacity=".53" />
        <path d={markCut} fill="#8c3700" opacity=".41" />
      </g>
      {intro && <path className="brand-ignition" data-intro-stroke d={markOutline} pathLength="1"
        stroke="var(--peach)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}
