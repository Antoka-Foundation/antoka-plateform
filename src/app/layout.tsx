import type { Metadata } from "next";
import { Bricolage_Grotesque, Sora, IBM_Plex_Mono } from "next/font/google";
import "@/styles/globals.css";
import { site } from "@/config/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  axes: ["opsz"],
  style: ["normal"],
  variable: "--font-bricolage",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sora",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Antoka — La preuve que l'on peut expliquer",
    template: "%s | Antoka",
  },
  description:
    "Antoka vérifie qui est derrière les entreprises malgaches et rend vos documents signés vérifiables par tous. Sources citées, aucun score.",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${bricolage.variable} ${sora.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
