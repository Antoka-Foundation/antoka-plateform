import type { Metadata } from "next";
import { FoundationPreview } from "@/components/dev/foundation-preview";

export const metadata: Metadata = {
  title: "Styleguide (interne)",
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  return <FoundationPreview />;
}
