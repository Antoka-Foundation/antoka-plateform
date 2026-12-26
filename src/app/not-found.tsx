import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";

// Hors de [locale] : le gabarit n’est pas hérité, il faut le rendre ici.
export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader lost />
      <main id="main-content">
        <NotFoundContent />
      </main>
      <SiteFooter />
    </>
  );
}
