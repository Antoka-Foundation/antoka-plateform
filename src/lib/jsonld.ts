import { site } from "@/config/site";
import { company } from "@/config/company";

/** Données structurées schema.org (base/09 §10). Jamais d'offers/aggregateRating. */

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  url: site.url,
  logo: new URL("/brand/antoka-lockup-horizontal.svg", site.url).toString(),
  areaServed: "MG",
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
};

export const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Antoka Evidence Operator",
  serviceType: "Dossier de preuve sur les personnes morales",
  provider: {
    "@type": "Organization",
    name: company.legalName,
    url: site.url,
  },
  areaServed: "MG",
};

export const softwareAppLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Antoka Signe",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Signature électronique, scellement de PDF et vérification de documents par QR code, à Madagascar.",
};

export function faqLd(
  groups: readonly { items: readonly { q: string; a: string }[] }[],
) {
  const mainEntity = groups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  );
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}
