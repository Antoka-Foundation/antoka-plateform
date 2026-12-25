import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@/styles/globals.css";
import { site } from "@/config/site";
import { homeMeta } from "@/content/fr/home";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Antoka — Des preuves que l’on peut expliquer",
    template: "%s | Antoka",
  },
  description: homeMeta.description,
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
