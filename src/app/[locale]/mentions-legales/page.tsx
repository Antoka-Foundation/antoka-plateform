import type { Metadata } from "next";
import { LegalPageView } from "@/components/layout/LegalPageView";
import { buildMetadata } from "@/lib/seo";
import { mentionsLegales } from "@/content/fr/legal";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Mentions légales",
    path: "/mentions-legales",
  });
}

export default function Page() {
  return <LegalPageView doc={mentionsLegales} />;
}
