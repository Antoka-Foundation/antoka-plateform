import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import { site } from "@/config/site";
import { homeMeta } from "@/content/fr/home";

// Geist réduite au latin courant et aux graisses utilisées : 141 → 53 Ko.
const sans = localFont({
  src: "../fonts/geist-latin.woff2",
  weight: "400 700",
  variable: "--font-geist-sans",
  display: "swap",
});
// Références de pièces uniquement : chargée à la demande.
const mono = localFont({
  src: "../fonts/geist-mono-latin.woff2",
  weight: "400 600",
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});
// Source Serif 4, coupe « display », réduite au français et au malgache.
const serif = localFont({
  src: [
    {
      path: "../fonts/source-serif-display.woff2",
      weight: "400 600",
      style: "normal",
    },
  ],
  variable: "--font-serif-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
// L’italique ne sert qu’à quelques titres : pas de préchargement.
const serifItalic = localFont({
  src: "../fonts/source-serif-display-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-serif-italic",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Antoka — Des preuves que l’on peut expliquer",
    template: "%s | Antoka",
  },
  description: homeMeta.description,
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0b1627" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable} ${serif.variable} ${serifItalic.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
