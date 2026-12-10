import Script from "next/script";

/**
 * Charge l'analytique sans cookie uniquement si `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`
 * est défini. Aucun script par défaut. Voir base/09 §13.
 */
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  return (
    <Script
      defer
      data-domain={domain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
