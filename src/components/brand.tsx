import { useId } from "react";
import { markCut, markFace, markFacets, markOutline, markViewBox } from "@/lib/brand-mark";

export function Brand({ className, intro = false }: { className?: string; intro?: boolean }) {
  const metal = useId();

  return (
    <svg className={["brand-mark", className].filter(Boolean).join(" ")} viewBox={markViewBox} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={metal} x1="18%" y1="0%" x2="80%" y2="100%">
          <stop stopColor="#fff3c7" />
          <stop offset=".38" stopColor="var(--peach)" />
          <stop offset=".69" stopColor="var(--pink)" />
          <stop offset="1" stopColor="#9e66f4" />
        </linearGradient>
      </defs>
      <g className="brand-metal">
        <path d={markFace} fill={"url(#" + metal + ")"} fillRule="evenodd" stroke="#ffe6d2" strokeOpacity=".65"
          strokeWidth=".7" strokeLinejoin="round" />
        <path d={markFacets} fill="#fff3e0" opacity=".53" />
        <path d={markCut} fill="#5d237b" opacity=".41" />
      </g>
      {intro && <path className="brand-ignition" data-intro-stroke d={markOutline} pathLength="1"
        stroke="#ffe5d9" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}
