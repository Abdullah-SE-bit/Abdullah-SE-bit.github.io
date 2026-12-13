"use client";

import { useState, type CSSProperties } from "react";
import { Boxes, Code2, Database, Wrench } from "lucide-react";
import { skills } from "@/content/portfolio";
import { TracePoint } from "./reveal-section";
import { SkillIcon } from "./skill-icon";

const icons = [Code2, Boxes, Database, Wrench];

export function SkillsOrbit() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const active = hovered ?? focused ?? pinned;
  const group = active === null ? undefined : skills[active];
  const ActiveIcon = active === null ? null : icons[active];
  const itemCount = group?.items.length ?? 0;
  const innerCount = itemCount > 7 ? Math.floor(itemCount / 2) : itemCount;

  return (
    <div className="skills-display">
      <div className="skills-orbit" role="group" aria-label="Explore skill categories"
        data-expanded={active !== null}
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
          return (
            <div key={group.label} className="skill-position" data-slot={index} data-expanded={expanded}>
              <button type="button" className="skill-node glass-card" aria-expanded={expanded} aria-controls="skill-expansion"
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
            </div>
          );
        })}
        <div id="skill-expansion" className="skill-expansion" data-slot={active ?? undefined} hidden={!group}>
          {group && ActiveIcon && (
            <>
              <div className="skill-focus glass-card" aria-hidden="true">
                <ActiveIcon size={20} />
                <span>{group.label}</span>
              </div>
              <ul key={group.label} aria-label={group.label + " entries"} className="skill-satellites">
                {group.items.map(({ name, icons, research }, order) => {
                  const outer = order >= innerCount;
                  const position = outer ? order - innerCount + .5 : order;
                  const count = outer ? itemCount - innerCount : innerCount;
                  const angle = (position / count - .25) * Math.PI * 2;
                  const orbit = { "--orbit-x": Math.cos(angle), "--orbit-y": Math.sin(angle), "--orbit-index": order } as CSSProperties;
                  return (
                    <li key={name} className="skill-satellite glass-card" style={orbit}
                      data-outer={outer ? "" : undefined} data-research={research ? "" : undefined}
                      aria-label={research ? name + ", fine-tuning research" : undefined}>
                      <span className="skill-icons">{icons.map((icon) => <SkillIcon key={icon} name={icon} />)}</span>
                      <span data-long-name={/\S{10}/.test(name) ? "" : undefined}>
                        {name === "bitsandbytes" ? <>bitsand<wbr />bytes</> : name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>
      <noscript>
        <div className="skills-fallback">
          {skills.map((group) => (
            <section key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map(({ name, icons }) => (
                  <li key={name}><span className="skill-icons">{icons.map((icon) => <SkillIcon key={icon} name={icon} />)}</span> {name}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </noscript>
    </div>
  );
}
