"use client";

import { useState, type CSSProperties } from "react";
import { Boxes, Code2, Database, Wrench } from "lucide-react";
import { skills } from "@/content/portfolio";
import { TracePoint } from "./reveal-section";

const icons = [Code2, Boxes, Database, Wrench];

export function SkillsOrbit() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const active = hovered ?? focused ?? pinned;

  return (
    <div className="skills-display">
      <div className="skills-orbit" role="group" aria-label="Explore skill categories"
        onPointerLeave={() => setHovered(null)}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null); }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setHovered(null);
            setFocused(null);
            setPinned(null);
          }
        }}>
        <span className="skills-core" aria-hidden="true"><TracePoint id="skills" /></span>
        {skills.map((group, index) => {
          const Icon = icons[index];
          const expanded = active === index;
          const entriesId = "skills-orbit-" + index;
          return (
            <div key={group.label} className="skill-position" data-slot={index} data-expanded={expanded}>
              <button type="button" className="skill-node glass-card" aria-expanded={expanded} aria-controls={entriesId}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(index); }}
                onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setFocused(index); }}
                onClick={() => {
                  setHovered(null);
                  setFocused(null);
                  setPinned((current) => current === index ? null : index);
                }}>
                <Icon size={20} aria-hidden="true" />
                <span>{group.label}</span>
              </button>
              <ul id={entriesId} aria-label={group.label + " entries"} className="skill-satellites" hidden={!expanded}>
                {group.items.map((item, order) => {
                  const angle = (order / group.items.length - .25) * Math.PI * 2;
                  const orbit = { "--orbit-x": Math.cos(angle), "--orbit-y": Math.sin(angle), "--orbit-index": order } as CSSProperties;
                  return <li key={item} className="skill-satellite glass-card" style={orbit}>{item}</li>;
                })}
              </ul>
            </div>
          );
        })}
      </div>
      <noscript>
        <div className="skills-fallback">
          {skills.map((group) => (
            <section key={group.label}><h3>{group.label}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></section>
          ))}
        </div>
      </noscript>
    </div>
  );
}
