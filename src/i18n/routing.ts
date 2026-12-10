import { defineRouting } from "next-intl/routing";

/**
 * Locales du site. Seul `fr` est actif (traductions mg/en non relues → 404 et
 * sélecteur grisé). Ajouter `mg`/`en` ici quand le contenu est prêt et relu.
 * Voir base/09 §4.
 */
export const routing = defineRouting({
  locales: ["fr"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
