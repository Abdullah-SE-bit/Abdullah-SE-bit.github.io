import { notFound } from "next/navigation";
import { projects } from "@/content/portfolio";
import { socialImage, socialSize } from "@/lib/social-image";

export const dynamic = "force-static";
export const alt = "A software engineering case study by Abdullah Adnan";
export const size = socialSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return socialImage(project.name, project.area);
}
