import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * Sitemap : ne lister que les pages réellement publiées et indexables.
 * Exclus : /styleguide (interne), /v/*, /signe/tarifs si masquée.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/evidence-operator", priority: 0.9 },
    { path: "/signe", priority: 0.9 },
    { path: "/signe/verifier", priority: 0.7 },
  ];
  return paths.map(({ path, priority }) => ({
    url: new URL(path, site.url).toString(),
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  }));
}
