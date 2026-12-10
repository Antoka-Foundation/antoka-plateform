import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/**
 * Sitemap : ne lister que les pages réellement publiées et indexables.
 * S'enrichit au fil des sprints (produits, confiance, à-propos, FAQ…).
 * Exclus : /styleguide (interne), /v/*, /signe/tarifs si masquée.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: new URL("/", site.url).toString(),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
