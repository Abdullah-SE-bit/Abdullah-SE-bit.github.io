import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowUpRight, Bot, Code2, Download, MapPin, ShoppingCart, Workflow,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ContactLinks } from "@/components/contact-links";
import { EnquiryLink } from "@/components/enquiry-link";
import { HomeMotion } from "@/components/home-motion";
import { Intro } from "@/components/intro";
import { PortfolioDepth } from "@/components/portfolio-depth";
import { ProjectBoard } from "@/components/project-board";
import { RevealSection, TracePoint } from "@/components/reveal-section";
import { SiteFooter } from "@/components/site-footer";
import { SkillsOrbit } from "@/components/skills-orbit";
import { education, opportunities, profile } from "@/content/portfolio";
import { siteUrl } from "@/lib/site";
import portrait from "../../profile.png";

const serviceIcons = { code: Code2, ai: Bot, commerce: ShoppingCart, automation: Workflow };

export const metadata: Metadata = {
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: { title: profile.name + " · Software Engineering", url: siteUrl ? "/" : undefined },
};

export default function Home() {
  return (
    <>
      <main id="main-content" tabIndex={-1} data-portfolio>
        <Intro />
        <PortfolioDepth />
        <HomeMotion />
        <div id="top" className="shell">
          <section className="hero-stage" aria-labelledby="hero-name" data-stage="hero">
            <div className="hero">
              <div className="hero-copy">
                <h1 id="hero-name" tabIndex={-1}>Muhammad <span>Abdullah Adnan</span></h1>
                <p className="hero-role">Software Engineering student at <span>FAST-NUCES Islamabad</span></p>
                <p className="hero-location"><MapPin size={17} aria-hidden="true" /> {profile.location}</p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#work">View selected work <ArrowDown size={17} aria-hidden="true" /></a>
                  <a className="button button-secondary" href={profile.cv} download>Download CV <Download size={17} aria-hidden="true" /></a>
                </div>
              </div>
              <div className="trace-gap hero-gap"><TracePoint id="hero" /></div>
              <figure className="portrait">
                <Image src={portrait} alt="Portrait of Muhammad Abdullah Adnan" preload
                  sizes="(max-width: 760px) min(90vw, 480px), (max-width: 1440px) 45vw, 620px"
                  quality={85} />
              </figure>
            </div>
          </section>

          <RevealSection id="work" className="work-section" inlinePoint>
            <ProjectBoard>
              <div className="section-title" data-stage-piece>
                <h2 id="work-title">Selected work</h2>
                <a className="text-link section-link" href={profile.github}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </ProjectBoard>
          </RevealSection>

          <RevealSection id="about" inlinePoint>
            <div className="split-cards">
              <article className="about-card glass-card" data-stage-piece>
                <h2 id="about-title">About me</h2>
                <p className="about-lead">{profile.summary}</p>
              </article>
              <div className="trace-gap"><TracePoint id="about" /></div>
              <article className="aspiration-card glass-card" data-stage-piece>
                <h3>What I’m working toward</h3>
                <p>{profile.aspirations}</p>
              </article>
            </div>
          </RevealSection>

          <RevealSection id="skills" inlinePoint>
            <h2 id="skills-title" data-stage-piece>Skills &amp; technologies</h2>
            <SkillsOrbit />
          </RevealSection>

          <RevealSection id="experience" className="education-section" inlinePoint>
            <div className="education-heading" data-stage-piece>
              <h2 id="experience-title">Education</h2>
              <div className="education-program">
                <p className="education-degree">{education.degree}</p>
                <p className="education-meta">{profile.university} <span>Expected {education.expectedGraduation}</span></p>
              </div>
              <a className="text-link section-link" href={profile.cv} download>Download CV <Download size={16} aria-hidden="true" /></a>
            </div>
            <ol className="education-timeline">
              {education.years.map(({ year, title, topics }) => (
                <li className="education-entry" key={year} data-education-entry={`education-${year}`}>
                  <TracePoint id={`education-${year}`} />
                  <time className="education-year" dateTime={String(year)}>{year}</time>
                  <article className="education-card glass-card">
                    <h3>{title}</h3>
                    <ul className="chips education-topics">
                      {topics.map((topic) => <li key={topic}>{topic}</li>)}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </RevealSection>

          <RevealSection id="services" inlinePoint>
            <h2 id="services-title" data-stage-piece>How I can help</h2>
            <div className="services-grid">
              <div className="trace-gap services-gap"><TracePoint id="services" /></div>
              {opportunities.map(({ title, description, icon, project }) => {
                const Icon = serviceIcons[icon];
                return (
                  <article className="service-card glass-card" key={title} data-stage-piece>
                    <Icon size={22} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <div className="service-links">
                      <EnquiryLink topic={title} />
                      {project && <Link className="text-link muted-link" href={"/work/" + project} aria-label={"Related work for " + title}>Related work</Link>}
                    </div>
                  </article>
                );
              })}
            </div>
          </RevealSection>

          <RevealSection id="contact" className="contact-section">
            <div className="contact-copy" data-stage-piece>
              <h2 id="contact-title">Let’s talk.</h2>
              <p>Have a project in mind, or want to discuss an internship? Tell me what you’re working on.</p>
              <a className="contact-email text-link" href={"mailto:" + profile.email}>{profile.email} <ArrowUpRight size={17} aria-hidden="true" /></a>
              <ContactLinks />
            </div>
            <ContactForm emailOnly={process.env.PAGES_STATIC_EXPORT === "1"} />
          </RevealSection>
        </div>
      </main>
      <SiteFooter home />
    </>
  );
}
