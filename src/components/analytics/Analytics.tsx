"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
const commercial = new Set([
  "/",
  "/contact",
  "/signe",
  "/signe/tarifs",
  "/signe/verifier",
  "/evidence-operator",
  "/evidence-operator/dossier-exemple",
  "/confiance",
  "/faq",
  "/a-propos",
]);

// Liste fermée. Aucune URL de navigation, référence ou donnée du formulaire.
function record(name: string, path: string, offer: string, placement: string) {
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
      props: { offer, placement, language: document.documentElement.lang },
    }),
  }).catch(() => {
    /* La mesure ne bloque jamais la navigation. */
  });
}

export function recordRequest(intent: string) {
  if (intent === "acces-signe" || intent === "pilote-evidence") {
    record(
      "Request confirmed",
      "/contact",
      intent === "acces-signe" ? "signe" : "evidence",
      "form",
    );
  }
}

export function Analytics() {
  const path = usePathname();
  useEffect(() => {
    if (!domain || !commercial.has(path)) return;
    record("pageview", path, "site", "page");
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
      const intent = new URLSearchParams(link.search).get("intent");
      if (link.pathname === "/evidence-operator/dossier-exemple")
        record("Sample opened", path, "evidence", placement);
      else if (link.pathname === "/contact" && intent === "pilote-evidence")
        record("Pilot clicked", path, "evidence", placement);
      else if (
        link.pathname === "/signe" ||
        (link.pathname === "/contact" && intent === "acces-signe")
      )
        record("Signe clicked", path, "signe", placement);
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [path]);
  return null;
}
