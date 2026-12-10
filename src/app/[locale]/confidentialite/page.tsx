import type { Metadata } from "next";
import { LegalPageView } from "@/components/layout/LegalPageView";
import { buildMetadata } from "@/lib/seo";
import { confidentialite } from "@/content/fr/legal";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Politique de confidentialité",
    path: "/confidentialite",
  });
}

export default function Page() {
  return <LegalPageView doc={confidentialite} />;
}
