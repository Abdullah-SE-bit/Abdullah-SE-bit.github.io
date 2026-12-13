import type { ReactNode } from "react";
import type { ProjectSlug } from "@/content/portfolio";

const telemetry = "M44 96l24-8 17 14 19-22 21 12 26 2 18 24 23-11 20 19 25-9 20 8 23 25 22-10 21 13";

const diagrams: Partial<Record<ProjectSlug, ReactNode>> = {
  reprolab: (
    <>
      <path className="diagram-line diagram-ink" pathLength="1" d="M140 109h48m-8-6 8 6-8 6m132-6h48m-8-6 8 6-8 6" />
      <rect className="diagram-node" x="26" y="66" width="114" height="86" rx="10" />
      <rect className="diagram-node" x="188" y="66" width="124" height="86" rx="10" />
      <rect className="diagram-node" x="360" y="66" width="114" height="86" rx="10" />
      <path className="diagram-line" d="M73 87h20v26H73zM78 94h10m-10 6h10m-10 6h7M232 94l18-10 18 10v20l-18 10-18-10zm0 0 18 10 18-10m-18 10v20M403 89h28v22h-28zM410 100l5 5 9-10" />
      <text className="diagram-label" x="83" y="137">Inputs</text>
      <text className="diagram-label" x="250" y="140">Local runner</text>
      <text className="diagram-label" x="417" y="137">Run bundle</text>
      <path className="diagram-axis" d="M250 152v23m167-23v23" />
      <text className="diagram-note" x="250" y="195">Docker · 9 engines</text>
      <text className="diagram-note" x="417" y="195">Logs · SHA-256</text>
    </>
  ),
  "fleetpulse-ai": (
    <>
      <path className="diagram-axis" d="M44 68v97h284M44 119h284" />
      <rect className="diagram-node" x="193" y="68" width="135" height="97" rx="7" />
      <path className="diagram-line" opacity=".23" d="M44 111l24 8 17-11 19 10 21-10 26 16 18-13 23 24 20-9 25 3 20 18 23-10 22 14 21 5" />
      <path className="diagram-line" opacity=".38" d="M44 82l24 14 17-9 19 10 21 11 26-13 18 8 23 21 20-17 25 30 20-12 23 17 22 5 21 10" />
      <path className="diagram-line diagram-ink" pathLength="1" d={telemetry} />
      <circle cx="322" cy="153" r="5" fill="currentColor" />
      <path className="diagram-line" d="M333 118h25m-6-6 6 6-6 6" />
      <rect className="diagram-node" x="365" y="76" width="98" height="81" rx="12" />
      <text className="diagram-value" x="414" y="111">RUL</text>
      <text className="diagram-note" x="414" y="133">Estimate</text>
      <text className="diagram-note" x="119" y="194">Sensor telemetry</text>
      <text className="diagram-label" x="270" y="194">30-cycle window</text>
      <text className="diagram-note" x="414" y="194">96 features</text>
    </>
  ),
  "sabaq-ai": (
    <>
      <rect className="diagram-node" x="36" y="76" width="114" height="77" rx="10" />
      <path className="diagram-line" d="M72 94h42m-42 11h28" />
      <text className="diagram-label" x="93" y="134">Syllabus</text>
      <path className="diagram-line diagram-ink" pathLength="1" d="M150 114h44m-7-6 7 6-7 6m122-6h44m-7-6 7 6-7 6" />
      <rect className="diagram-node" x="194" y="76" width="115" height="77" rx="10" />
      <circle cx="249" cy="100" r="10" className="diagram-line" />
      <path className="diagram-line" d="m256 107 7 7" />
      <text className="diagram-label" x="251" y="135">Retrieval</text>
      <rect className="diagram-node" x="353" y="76" width="116" height="77" rx="10" />
      <path className="diagram-line" d="m399 102 8 8 14-16" />
      <text className="diagram-label" x="411" y="135">Cited answer</text>
      <path className="diagram-axis" d="M251 154v23" />
      <rect className="diagram-node" x="151" y="177" width="200" height="34" rx="17" />
      <text className="diagram-note" x="251" y="198">Check the source passage</text>
    </>
  ),
  "idea-validator": (
    <>
      <path className="diagram-line diagram-ink" pathLength="1" d="M140 113h46m128 0h46M251 139v46m0-20h109m0 0v20m-109-20H140v20" />
      <rect className="diagram-node" x="28" y="85" width="112" height="55" rx="10" />
      <rect className="diagram-node" x="186" y="85" width="128" height="55" rx="10" />
      <rect className="diagram-node" x="360" y="85" width="112" height="55" rx="10" />
      <text className="diagram-label" x="84" y="118">Evidence</text>
      <text className="diagram-label" x="250" y="110">Six scored</text>
      <text className="diagram-note" x="250" y="126">dimensions</text>
      <text className="diagram-label" x="416" y="118">Verdict</text>
      <circle cx="140" cy="186" r="4" fill="currentColor" />
      <circle cx="251" cy="186" r="4" fill="currentColor" />
      <circle cx="360" cy="186" r="4" fill="currentColor" />
      <text className="diagram-note" x="140" y="209">Hard gates</text>
      <text className="diagram-note" x="251" y="209">Goal weights</text>
      <text className="diagram-note" x="360" y="209">Stability</text>
    </>
  ),
  "cat-connect": (
    <>
      <rect className="diagram-node" x="41" y="62" width="418" height="144" rx="13" />
      <path className="diagram-axis" d="M41 88h418M116 88v118M53 113h48m-48 19h34m-34 19h48m-48 19h41" />
      <path className="diagram-line diagram-ink" pathLength="1" d="M54 75h48m29 0h95" />
      {[
        { x: 134, y: 100, label: "Intake", mark: "M0 5h16m-8-8v16" },
        { x: 287, y: 100, label: "Medical", mark: "M0 7h5l4-7 4 12 3-5h6" },
        { x: 134, y: 151, label: "Adoption", mark: "M0 4c0-6 7-7 10-1 3-6 10-5 10 1 0 4-5 7-10 11C5 11 0 8 0 4Z" },
        { x: 287, y: 151, label: "Fostering", mark: "M0 7 10 0l10 7m-3-1v9H3V6" },
      ].map(({ x, y, label, mark }) => (
        <g key={label} transform={`translate(${x} ${y})`}>
          <rect className="diagram-node" width="145" height="43" rx="7" />
          <path className="diagram-line" transform="translate(13 16)" d={mark} />
          <text className="diagram-label" x="88" y="27">{label}</text>
        </g>
      ))}
    </>
  ),
};

export function EngineeringDiagram({ slug }: { slug: ProjectSlug }) {
  const drawing = diagrams[slug];
  return drawing && <svg className="engineering-diagram" viewBox="0 0 500 243" aria-hidden="true">{drawing}</svg>;
}
