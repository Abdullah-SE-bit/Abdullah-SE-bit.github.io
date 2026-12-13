"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { education, opportunities, profile, projects } from "@/content/portfolio";

const entries = [
  { label: "Home", href: "/#top", type: "Section", terms: profile.name },
  { label: "Services", href: "/#services", type: "Section", terms: `project help ${opportunities.map(({ title, description }) => `${title} ${description}`).join(" ")}` },
  { label: "Our work", href: "/#work", type: "Section", terms: "projects case studies portfolio" },
  { label: "About", href: "/#about", type: "Section", terms: profile.summary },
  { label: "Skills & technologies", href: "/#skills", type: "Section", terms: "codes programming frameworks databases tools" },
  { label: "Education", href: "/#experience", type: "Section", terms: `${profile.university} ${education.degree}` },
  { label: "Contact", href: "/#contact", type: "Section", terms: "email whatsapp phone social start a project" },
  ...projects.map(({ slug, name, stack, area }) => ({
    label: name, href: "/work/" + slug, type: "Project", terms: [area, ...stack].join(" "),
  })),
  { label: "Download CV", href: profile.cv, type: "PDF", terms: "resume résumé curriculum vitae" },
];

export function SiteSearch({ onOpen }: { onOpen: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = entries.filter(({ label, terms: keywords }) =>
    terms.every((term) => (label + " " + keywords).toLowerCase().includes(term)));

  const open = useCallback(() => {
    if (!dialog.current || dialog.current.open) return;
    onOpen();
    setQuery("");
    dialog.current.showModal();
    input.current?.focus();
  }, [onOpen]);

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k" || document.documentElement.dataset.intro) return;
      event.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else open();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [open]);

  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <button className="header-icon" type="button" aria-label="Search the portfolio" title="Search (Ctrl+K)"
        aria-keyshortcuts="Control+K Meta+K" onClick={open}>
        <Search size={20} aria-hidden="true" />
      </button>
      <dialog ref={dialog} className="site-search" aria-label="Search the portfolio"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className="site-search-panel">
          <form role="search" className="site-search-form" onSubmit={(event) => {
            event.preventDefault();
            results.current?.querySelector("a")?.click();
          }}>
            <input ref={input} value={query} onChange={(event) => setQuery(event.target.value)}
              aria-label="Search portfolio pages" placeholder="Search the portfolio" autoComplete="off" />
            <button className="header-icon" type="button" aria-label="Close search" onClick={close}>
              <X size={20} aria-hidden="true" />
            </button>
          </form>
          <ul className="site-search-results" ref={results} aria-label="Search results">
            {matches.map(({ label, href, type }) => (
              <li key={href}>
                {type === "PDF" ? <a href={href} download onClick={close}>{label} <span>{type}</span></a>
                  : <Link href={href} onClick={close}>{label} <span>{type}</span></Link>}
              </li>
            ))}
          </ul>
          {!matches.length && <p className="site-search-empty" role="status">No matching sections or projects.</p>}
        </div>
      </dialog>
    </>
  );
}
