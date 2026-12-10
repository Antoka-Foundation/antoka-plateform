import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

/**
 * Configuration de la requête i18n. Les textes métier proviennent de
 * `src/content/{locale}/*` (modules typés) ; les `messages` next-intl ne
 * contiennent que les chaînes d'interface éventuelles.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale,
    messages: {},
  };
});
