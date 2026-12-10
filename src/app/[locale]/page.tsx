import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
import { ProofMarquee } from "@/components/sections/home/ProofMarquee";
import { Problem } from "@/components/sections/home/Problem";
import { Products } from "@/components/sections/home/Products";
import { Anatomy } from "@/components/sections/home/Anatomy";
import { Principles } from "@/components/sections/home/Principles";
import { Audiences } from "@/components/sections/home/Audiences";
import { LocalFacts } from "@/components/sections/home/LocalFacts";
import { Status } from "@/components/sections/home/Status";
import { Founders } from "@/components/sections/home/Founders";
import { FaqShort } from "@/components/sections/home/FaqShort";
import { CtaFinal } from "@/components/sections/home/CtaFinal";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationLd, websiteLd } from "@/lib/jsonld";
import { homeMeta } from "@/content/fr/home";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: homeMeta.title,
    description: homeMeta.description,
    path: "/",
  });
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />
      <Hero />
      <ProofMarquee />
      <Problem />
      <Products />
      <Anatomy />
      <Principles />
      <Audiences />
      <LocalFacts />
      <Status />
      <Founders />
      <FaqShort />
      <CtaFinal />
    </>
  );
}
