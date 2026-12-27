"use client";

import { useEffect } from "react";
import { useSelectedLayoutSegments } from "next/navigation";

import { source } from "@/lib/acquisition";
import { paths } from "@/content/fr/offers";

let entry = "site";
export function channel() {
  const src = new URLSearchParams(location.search).get("src");
  if (src !== null) entry = source(src);
  return entry;
}
function offerAt(path: string) {
  return Object.entries(paths).find(([, url]) => url === path)?.[0];
}
const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const sample = "/evidence-operator/dossier-exemple";
const commercial = new Set([
  "/",
  ...Object.values(paths),
  "/methode",
  sample,
  "/confiance",
  "/faq",
  "/a-propos",
]);

// Liste fermée. Aucune URL de navigation, référence ou donnée du formulaire.
export function record(
  name: string,
  path: string,
  offer: string,
  placement: string,
) {
  if (!domain || !commercial.has(path) || navigator.doNotTrack === "1") return;
  void fetch("https://plausible.io/api/event", {
    method: "POST",
    keepalive: true,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({
      domain,
      name,
      url: `https://${domain}${path}`,
      props: {
        source: channel(),
        offer,
        placement,
        language: document.documentElement.lang,
      },
    }),
  }).catch(() => {
    /* La mesure ne bloque jamais la navigation. */
  });
}

export function Analytics() {
  // Le layout se trouve sous [locale], y compris lors du rendu statique.
  const path = "/" + useSelectedLayoutSegments().join("/");
  useEffect(() => {
    channel();
    if (!domain || !commercial.has(path)) return;
    const offer = offerAt(path);
    record("pageview", path, offer ?? "site", "page");
    if (offer && offer !== "contact")
      record("Offer viewed", path, offer, "page");
    function click(event: MouseEvent) {
      const link =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (
        !link ||
        link.origin !== location.origin ||
        path !== location.pathname
      )
        return;
      const placement = link.closest("header")
        ? "header"
        : link.closest("footer")
          ? "footer"
          : (link.closest("section")?.dataset.placement ?? "body");
      const destination = offerAt(link.pathname);
      if (destination && (!link.hash || link.hash === "#demande"))
        record("CTA clicked", path, destination, placement);
      if (link.pathname === sample)
        record("Sample opened", path, "evidence", placement);
    }
    function exampleChange({ target }: Event) {
      if (
        path !== "/" ||
        location.pathname !== "/" ||
        !(target instanceof HTMLInputElement) ||
        target.type !== "radio"
      )
        return;
      const code =
        target.name === "case"
          ? target.value
          : target.closest("article")?.dataset.case;
      if (code !== "B" && code !== "C" && code !== "S") return;
      if (target.name === "case")
        record("Example selected", path, code, "offers");
      if (target.name === `option-${code}`)
        record("Example compared", path, code, "offers");
    }
    document.addEventListener("click", click);
    document.addEventListener("change", exampleChange);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("change", exampleChange);
    };
  }, [path]);
  return null;
}
