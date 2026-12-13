import type { MetadataRoute } from "next";
import { projects } from "@/content/portfolio";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl || process.env.VERCEL_ENV === "preview") return [];
  return ["/", ...projects.map((project) => "/work/" + project.slug)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
