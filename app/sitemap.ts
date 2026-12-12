import type { MetadataRoute } from "next";
import { projectsWithPages } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/` },
    ...projectsWithPages.map((p) => ({ url: `${site.url}/projects/${p.slug}/` })),
  ];
}
