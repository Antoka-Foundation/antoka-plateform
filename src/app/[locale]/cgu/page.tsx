import type { Metadata } from "next";
import { LegalPageView } from "@/components/layout/LegalPageView";
import { buildMetadata } from "@/lib/seo";
import { cgu } from "@/content/fr/legal";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Conditions générales d'utilisation",
    path: "/cgu",
  });
}

export default function Page() {
  return <LegalPageView doc={cgu} />;
}
