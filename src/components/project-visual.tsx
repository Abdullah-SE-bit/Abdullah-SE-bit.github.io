import {
  Activity, BookOpen, Box, BusFront, Database, GraduationCap, LayoutDashboard, ListChecks, UsersRound,
} from "lucide-react";
import type { ProjectSlug } from "@/content/portfolio";
import { EngineeringDiagram } from "./engineering-diagram";

const captions = {
  reprolab: { icon: Box, title: "Reproduction workflow" },
  "fleetpulse-ai": { icon: Activity, title: "Telemetry pipeline" },
  "sabaq-ai": { icon: BookOpen, title: "Tutoring workflow" },
  "idea-validator": { icon: ListChecks, title: "Decision workflow" },
  "cat-connect": { icon: LayoutDashboard, title: "Dashboard schematic" },
  bogo: { icon: BusFront, title: "Route schematic" },
  flake: { icon: Database, title: "System diagram" },
};
const busRoute = "M61 241h61c15 0 23-8 28-21l22-49c4-8 10-11 18-11h53c12 0 20-8 28-18l19-20c7-8 15-12 29-12h64c14 0 20-4 29-13l32-29h56";

export function ProjectVisual({ slug, label }: { slug: ProjectSlug; label: string }) {
  const { icon: Icon, title } = captions[slug];
  return (
    <div className={`project-visual visual-${slug}`} role="img" aria-label={label}>
      <span className="visual-caption">
        <Icon /> {title}
      </span>
      <EngineeringDiagram slug={slug} />
      {slug === "bogo" && (
        <svg viewBox="0 0 560 310" className="map-visual" aria-hidden="true">
          <g className="bogo-streets" fill="none" stroke="#97546b" strokeWidth="18" opacity=".62">
            <path d="M-25 223C152 195 193 207 288 154S417 79 585 98M9 52C109 97 96 162 128 209S216 270 269 331M303-12C316 53 269 75 276 132S351 159 373 211 372 269 420 325M-15 280C150 270 235 239 326 259S440 288 591 241M421-18C415 59 464 118 504 114S564 122 584 141" />
          </g>
          <g fill="none" stroke="currentColor" strokeWidth="2" opacity=".27" strokeDasharray="5 7">
            <path d="M55 101H121l59 60m103-34V64l61-39m44 101 45 60h92M190 160l40 66h84l40 44" />
          </g>
          <path d={busRoute} fill="none" className="project-route bogo-halo" pathLength="1" stroke="currentColor" opacity=".28"
            strokeWidth="14" strokeLinecap="round" />
          <path d={busRoute} fill="none" className="project-route bogo-route" pathLength="1" stroke="currentColor"
            strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <g className="project-stops bogo-stops" stroke="currentColor" strokeWidth="3">
            <circle cx="61" cy="241" r="7" /><circle cx="145" cy="231" r="6" />
            <circle cx="189" cy="160" r="6" /><circle cx="284" cy="128" r="6" />
            <circle cx="386" cy="110" r="6" /><circle cx="500" cy="68" r="7" />
          </g>
          <circle className="bogo-terminal" cx="500" cy="68" r="16" fill="none" stroke="currentColor" opacity=".46" />
          <path d="M25 221v18m-9-9h18m499-171v22m-11-11h22" fill="none" stroke="currentColor" opacity=".35" />
        </svg>
      )}
      {slug === "flake" && (
        <div className="portal-diagram" aria-hidden="true">
          <div className="portal-roles">
            <span><GraduationCap />Student</span>
            <span><BookOpen />Teacher</span>
            <span><UsersRound />Admin</span>
          </div>
          <div className="portal-connectors"><i /><i /><i /></div>
          <div className="portal-system"><Database /><span>Flake portal</span></div>
        </div>
      )}
    </div>
  );
}
