"use client";

import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects, type ProjectSlug } from "@/content/portfolio";
import { ProjectVisual } from "./project-visual";
import { TracePoint } from "./reveal-section";

export function ProjectBoard() {
  const board = useRef<HTMLDivElement>(null);
  const restoringFocus = useRef(false);
  const [hovered, setHovered] = useState<ProjectSlug | null>(null);
  const [focused, setFocused] = useState<ProjectSlug | null>(null);
  const active = hovered ?? focused;

  useEffect(() => {
    if (!active) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const card = board.current?.querySelector("[data-project-active]");
      if (card?.contains(document.activeElement)) {
        restoringFocus.current = true;
        card.querySelector<HTMLElement>(".project-tile-link")?.focus({ preventScroll: true });
        restoringFocus.current = false;
      }
      setHovered(null);
      setFocused(null);
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [active]);

  return (
    <div className="work-grid" ref={board} data-project-preview={active ? "" : undefined}>
      <div className="trace-gap work-gap"><TracePoint id="work" /></div>
      {projects.map(({ slug, name, area, summary, stack, repo, diagramLabel }) => {
        const expanded = active === slug;
        return (
          <article key={slug} className="project-card" data-project-motion={slug} data-project-active={expanded ? "" : undefined}
            onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(slug); }}
            onPointerLeave={() => setHovered((current) => current === slug ? null : current)}
            onFocus={(event) => {
              if (!restoringFocus.current && event.target.matches(":focus-visible")) {
                setHovered(null);
                setFocused(slug);
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setFocused((current) => current === slug ? null : current);
              }
            }}>
            <div className="project-panel glass-card">
              <div className="project-media" aria-hidden="true">
                <ProjectVisual slug={slug} label={diagramLabel} />
              </div>
              <div className="project-copy">
                <p className="project-area project-details" hidden={!expanded}>{area}</p>
                <h3 id={"tile-" + slug}>{name}</h3>
                <div className="project-details" hidden={!expanded}>
                  <p className="project-summary">{summary}</p>
                  <ul className="chips" aria-label="Technologies">
                    {stack.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                </div>
                <div className="project-actions">
                  <Link className="project-tile-link" href={"/work/" + slug} prefetch={false}
                    aria-labelledby={"tile-" + slug}>
                    <span hidden={!expanded}>View case study</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                  {expanded && repo && (
                    <a className="icon-link" href={repo} aria-label={name + " source code on GitHub"}>
                      <Github size={17} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
