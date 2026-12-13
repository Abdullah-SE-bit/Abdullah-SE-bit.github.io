"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/content/portfolio";
import { Brand } from "./brand";
import { SiteSearch } from "./site-search";

const sections = [
  { id: "top", label: "Home" },
  { id: "services", label: "Services" },
  { id: "work", label: "Our work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [active, setActive] = useState("top");
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const desktop = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const current = home ? active : pathname.startsWith("/work/") ? "work" : "";
  const sectionUrl = (id: string) => (home ? "#" : "/#") + id;

  const closeMenu = useCallback(() => {
    if (menu.current?.open) menu.current.open = false;
  }, []);

  useEffect(() => {
    closeMenu();
    const landmarks = home ? sections.flatMap(({ id }) => {
      const node = document.getElementById(id);
      return node ? [node] : [];
    }) : [];
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = documentHeight > 0 ? Math.min(1, Math.max(0, y / documentHeight)) : 0;
      if (progress.current) progress.current.style.transform = "scaleX(" + fraction + ")";
      if (header.current) {
        if (y > 20) header.current.dataset.scrolled = "true";
        else delete header.current.dataset.scrolled;
      }
      if (!home) return;
      const readingLine = window.innerHeight * .38;
      let nearest = -Infinity;
      let id = "top";
      for (const node of landmarks) {
        const position = node.getBoundingClientRect().top;
        if (position <= readingLine && position > nearest) {
          nearest = position;
          id = node.id;
        }
      }
      setActive(id);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    const changes = new ResizeObserver(schedule);
    changes.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      changes.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [pathname, home, closeMenu]);

  useEffect(() => {
    const nav = desktop.current;
    const link = nav?.querySelector<HTMLElement>("a[aria-current]");
    if (!nav || !link) return;
    const measure = () => {
      if (!link.offsetWidth) return;
      nav.style.setProperty("--pill-x", link.offsetLeft + "px");
      nav.style.setProperty("--pill-width", link.offsetWidth + "px");
      nav.dataset.pillReady = "true";
    };
    measure();
    const changes = new ResizeObserver(measure);
    changes.observe(nav);
    changes.observe(link);
    return () => changes.disconnect();
  }, [current]);

  const navigation = sections.map(({ id, label }) => (
    <Link key={id} href={sectionUrl(id)} onClick={closeMenu}
      aria-current={current === id ? (home ? "location" : "page") : undefined}>
      {label}
    </Link>
  ));

  return (
    <header ref={header} className="site-header">
      <span ref={progress} className="header-progress" aria-hidden="true" />
      <div className="header-inner">
        <Link href={home ? "#top" : "/"} className="brand-link" aria-label="Muhammad Abdullah Adnan, home" onClick={closeMenu}>
          <Brand />
          <span className="header-wordmark" aria-hidden="true">Abdullah Adnan</span>
        </Link>
        <nav ref={desktop} className="desktop-nav" aria-label="Main navigation">
          {navigation}
        </nav>
        <div className="header-actions">
          <SiteSearch onOpen={closeMenu} />
          <Link className="header-cta" href={sectionUrl("contact")}>
            Start a project <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
            if (event.key === "Escape" && menu.current?.open) {
              closeMenu();
              menu.current.querySelector("summary")?.focus();
            }
          }}>
            <summary className="header-icon" aria-label="Menu">
              <Menu className="menu-open-icon" size={20} aria-hidden="true" />
              <X className="menu-close-icon" size={20} aria-hidden="true" />
            </summary>
            <div className="mobile-panel">
              <nav aria-label="Mobile navigation">{navigation}</nav>
              <Link className="header-cta" href={sectionUrl("contact")} onClick={closeMenu}>Start a project</Link>
              <a className="mobile-cv" href={profile.cv} download onClick={closeMenu}>
                <Download size={15} aria-hidden="true" /> Download CV
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
