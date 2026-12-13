import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Code2, Download, Github, GraduationCap, MapPin, Terminal,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { ContactLinks } from "@/components/contact-links";
import { EnquiryLink } from "@/components/enquiry-link";
import { HomeMotion } from "@/components/home-motion";
import { Intro } from "@/components/intro";
import { PortfolioDepth } from "@/components/portfolio-depth";
import { ProjectVisual } from "@/components/project-visual";
import { RevealSection, TracePoint } from "@/components/reveal-section";
import { SiteFooter } from "@/components/site-footer";
import { SkillsOrbit } from "@/components/skills-orbit";
import { education, opportunities, profile, projects } from "@/content/portfolio";
import { siteUrl } from "@/lib/site";
import portrait from "../../profile.png";

export const metadata: Metadata = {
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: { title: profile.name + " · Software Engineering", url: siteUrl ? "/" : undefined },
};

const projectOrder = ["ocean-route-navigation", "flake", "bogo"];
const selectedProjects = [...projects].sort((a, b) => projectOrder.indexOf(a.slug) - projectOrder.indexOf(b.slug));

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
              <figure className="portrait glass-card">
                <div className="portrait-image">
                  <Image src={portrait} alt="Portrait of Muhammad Abdullah Adnan" fill preload
                    sizes="(max-width: 760px) 84vw, (max-width: 1300px) 36vw, 490px"
                    placeholder="blur" quality={85} />
                </div>
              </figure>
            </div>
          </section>

          <RevealSection id="work" className="work-section" inlinePoint>
            <div className="section-title" data-stage-piece>
              <h2 id="work-title">Selected work</h2>
              <a className="text-link section-link" href={profile.github}>GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            </div>
            <div className="work-grid">
              <div className="trace-gap work-gap"><TracePoint id="work" /></div>
              {selectedProjects.map((project) => (
                <article key={project.slug} className={project.slug === "bogo" ? "project-card glass-card project-featured" : "project-card glass-card"}
                  data-project-motion={project.slug}>
                  <div className="project-media">
                    <ProjectVisual slug={project.slug} label={project.diagramLabel} />
                  </div>
                  <div className="project-copy">
                    <p className="project-area">{project.area}</p>
                    <h3><Link href={"/work/" + project.slug}>{project.name}</Link></h3>
                    <p>{project.summary}</p>
                    <ul className="chips" aria-label="Technologies">
                      {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                    <div className="project-actions">
                      <Link className="button button-secondary" href={"/work/" + project.slug}>
                        View case study <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                      <a className="icon-link" href={project.repo} aria-label={project.name + " source code on GitHub"}>
                        <Github size={18} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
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

          <RevealSection id="experience" inlinePoint>
            <div className="section-title" data-stage-piece>
              <h2 id="experience-title">Experience &amp; education</h2>
              <a className="text-link section-link" href={profile.cv} download>Download CV <Download size={16} aria-hidden="true" /></a>
            </div>
            <div className="split-cards">
              <article className="timeline-card glass-card" data-stage-piece>
                <span className="tile-icon"><GraduationCap size={21} aria-hidden="true" /></span>
                <p className="project-area">{education.semester}</p>
                <h3>{profile.university}</h3>
                <p>{education.degree}</p>
                <p className="timeline-date">{education.dates}</p>
                <ul className="chips" aria-label="Selected coursework">
                  {education.coursework.map((course) => <li key={course}>{course}</li>)}
                </ul>
              </article>
              <div className="trace-gap"><TracePoint id="experience" /></div>
              <article className="timeline-card glass-card" data-stage-piece>
                <span className="tile-icon"><Terminal size={20} aria-hidden="true" /></span>
                <p className="project-area">Software engineering projects</p>
                <h3>Backend, desktop &amp; simulation</h3>
                <p>Built a Flask university portal, a layered JavaFX transit application, and a C++ maritime simulator. These projects gave me practice with database design, access control, and graph algorithms.</p>
                <a className="text-link" href="#work">Explore the projects <ArrowUpRight size={16} aria-hidden="true" /></a>
              </article>
            </div>
          </RevealSection>

          <RevealSection id="services" inlinePoint>
            <h2 id="services-title" data-stage-piece>How I can help</h2>
            <div className="services-grid">
              <div className="trace-gap services-gap"><TracePoint id="services" /></div>
              {opportunities.map((service) => (
                <article className="service-card glass-card" key={service.title} data-stage-piece>
                  <Code2 size={22} aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-links">
                    <EnquiryLink topic={service.title} />
                    <Link className="text-link muted-link" href={"/work/" + service.project} aria-label={"Related work for " + service.title}>Related work</Link>
                  </div>
                </article>
              ))}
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
