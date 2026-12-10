import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Toutes les routes sauf API, fichiers statiques/_next/vercel et fichiers
  // avec une extension (robots.txt, sitemap.xml, images…).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
