import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://verify.antoka.mg'),
  title: {
    default: 'Antoka — Vérification documentaire d\'identité pour Madagascar',
    template: '%s | Antoka',
  },
  description:
    'Antoka est le premier moteur de vérification documentaire conçu spécifiquement pour Madagascar. CIN verte, PRODIGY biométrique, offline-first, conforme CMIL/AML-CFT.',
  keywords: [
    'vérification identité Madagascar',
    'KYC Madagascar',
    'CIN biométrique PRODIGY',
    'vérification documentaire',
    'offline KYC',
    'CMIL conformité',
    'IMF banque Madagascar',
    'Antoka',
  ],
  openGraph: {
    title: 'Antoka — Vérification documentaire pour Madagascar',
    description: 'Le premier moteur de vérification documentaire offline-first conçu pour Madagascar. OCR spécialisé, QR PRODIGY, scoring de fiabilité, conformité CMIL.',
    type: 'website',
    locale: 'fr_MG',
    siteName: 'Antoka',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antoka — Vérification documentaire pour Madagascar',
    description: 'Le premier moteur de vérification documentaire offline-first conçu pour Madagascar.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${outfit.variable}`}>
      <body className="bg-[#0A1128] antialiased" style={{ fontFamily: 'Inter, sans-serif' }}>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
