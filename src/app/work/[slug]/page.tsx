import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import { SiteFooter } from "@/components/site-footer";
import { projects } from "@/content/portfolio";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const pathname = "/work/" + project.slug;
  return {
    title: project.name,
    description: project.summary,
    alternates: siteUrl ? { canonical: pathname } : undefined,
    openGraph: { title: project.name + " · Abdullah Adnan", description: project.summary, url: siteUrl ? pathname : undefined },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <main id="main-content" className="shell case-study" data-project-theme={project.slug} tabIndex={-1}>
        <Link className="text-link back-link" href="/#work"><ArrowLeft size={17} aria-hidden="true" /> Selected work</Link>
        <div className="case-header">
          <p className="project-area">{project.area}</p>
          <h1>{project.name}</h1>
          <p>{project.summary}</p>
          <div className="case-actions">
            <a className="button button-primary" href={project.repo}>
              <Github size={18} aria-hidden="true" /> View source code <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <span className="timeline-date">{project.dates}</span>
          </div>
        </div>
        <div className="case-visual"><ProjectVisual slug={project.slug} label={project.diagramLabel} /></div>
        <div className="case-body">
          <aside className="case-stack">
            <h2>Technologies</h2>
            <ul className="chips">{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
          </aside>
          <div className="case-prose">
            <section><h2>The problem</h2><p>{project.context}</p></section>
            <section><h2>What I built</h2><ul>{project.contribution.map((entry) => <li key={entry}>{entry}</li>)}</ul></section>
            <section><h2>Engineering decision</h2><p>{project.decision}</p></section>
            <section><h2>Result</h2><p>{project.result}</p></section>
          </div>
        </div>
        <div className="case-bottom">
          <Link href="/#contact" className="text-link">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Link>
          <Link href={"/work/" + next.slug} className="next-project">
            <span>Next project</span>
            <strong>{next.name} <ArrowRight size={20} aria-hidden="true" /></strong>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
