import type { MetadataRoute } from "next";
import { profile, projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.seo.siteUrl;
  return [
    { url: base, priority: 1 },
    { url: `${base}/resume`, priority: 0.8 },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}`, priority: 0.6 })),
  ];
}
