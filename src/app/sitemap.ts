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
    { path: "/evidence-operator/dossier-exemple", priority: 0.7 },
    { path: "/signe", priority: 0.9 },
    ...[
      "/methode",
      "/evidence-operator/portefeuille-entreprises",
      "/evidence-operator/pouvoirs-de-signature",
      "/signe/attestations-de-formation",
    ].map((path) => ({ path, priority: 0.8 })),
    { path: "/confiance", priority: 0.7 },
    { path: "/a-propos", priority: 0.6 },
    { path: "/faq", priority: 0.6 },
    { path: "/contact", priority: 0.8 },
    { path: "/mentions-legales", priority: 0.3 },
    { path: "/confidentialite", priority: 0.3 },
    { path: "/cgu", priority: 0.3 },
  ];
  return paths.map(({ path, priority }) => ({
    url: new URL(path, site.url).toString(),
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  }));
}
