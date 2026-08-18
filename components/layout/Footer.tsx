import Link from 'next/link';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  produit: {
    title: 'Produit',
    links: [
      { label: 'Capture & Image', href: '/produit#capture' },
      { label: 'OCR & Parsing', href: '/produit#ocr' },
      { label: 'QR PRODIGY', href: '/produit#prodigy' },
      { label: 'Scoring', href: '/produit#scoring' },
      { label: 'Offline-first', href: '/produit#offline' },
    ],
  },
  confiance: {
    title: 'Confiance',
    links: [
      { label: 'Souveraineté des données', href: '/confiance#souverainete' },
      { label: 'Conformité CMIL', href: '/confiance#cmil' },
      { label: 'Architecture offline', href: '/confiance#offline' },
    ],
  },
  ecosysteme: {
    title: 'Écosystème',
    links: [
      { label: 'Antoka', href: '/produit' },
      { label: 'Antoka Trail', href: '/ecosysteme#trail' },
      { label: 'Antoka Risk Lens', href: '/ecosysteme#risklens' },
    ],
  },
  entreprise: {
    title: 'Entreprise',
    links: [
      { label: 'Contact & Démo', href: '/contact' },
      { label: 'Politique de confidentialité', href: '/confidentialite' },
      { label: "Conditions d'utilisation", href: '/cgu' },
    ],
  },
};

const socials = [
  {
    label: 'X (Twitter)',
    href: 'https://x.com/antoka',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/antoka',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.554V9h3.565v11.452z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/antoka',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.026 1.792-4.697 4.533-4.697 1.313 0 2.686.235 2.686.235v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.265h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative bg-[#0A1128] border-t border-[#C9A227]/15 overflow-hidden">
      {/* Gold glow */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(201,162,39,0.08) 0%, rgba(201,162,39,0.03) 40%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-8">
        {/* ── Top grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <span className="block mb-5 text-white/40 text-[10px] tracking-[0.2em] uppercase font-medium">
              Infrastructure de confiance numérique
            </span>

            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm">
              Le premier moteur de vérification documentaire d&apos;identité conçu spécifiquement
              pour Madagascar. Offline-first, conforme CMIL, souverain.
            </p>

            {/* Compliance badges */}
            <div className="flex flex-wrap gap-2 mb-7">
              {['CMIL', 'PRODIGY/UGD', 'AML/CFT'].map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full border border-[#C9A227]/30 text-[#C9A227]/90 bg-[#C9A227]/[0.04]"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Contact info */}
            <div className="space-y-2.5">
              <a
                href="mailto:contact@antoka.mg"
                className="group inline-flex items-center gap-2 text-white/50 text-sm hover:text-[#C9A227] transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#C9A227]/40 transition-colors">
                  <Mail size={13} />
                </span>
                contact@antoka.mg
              </a>
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={13} />
                </span>
                Antoka — Madagascar
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-1 h-4 bg-[#C9A227]/70 rounded-full" aria-hidden="true" />
                  <h3 className="text-white text-xs font-semibold tracking-[0.2em] uppercase">
                    {section.title}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-white/45 text-sm hover:text-[#C9A227] transition-colors"
                      >
                        <span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#C9A227]">
                          →
                        </span>
                        <span className="-translate-x-4 group-hover:translate-x-0 transition-transform duration-200">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-white/[0.06] pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-white/30 text-xs">
              © {new Date().getFullYear()} Antoka. Tous droits réservés.
            </p>

            <div className="flex items-center gap-5">
              <Link
                href="/confidentialite"
                className="text-white/30 text-xs hover:text-white/60 transition-colors"
              >
                Confidentialité
              </Link>
              <Link href="/cgu" className="text-white/30 text-xs hover:text-white/60 transition-colors">
                CGU
              </Link>

              {/* Social icons */}
              <div className="flex items-center gap-2 ml-3 pl-5 border-l border-white/[0.08]">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-white/40 hover:text-[#0A1128] hover:bg-[#C9A227] hover:border-[#C9A227] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(201,162,39,0.35)] transition-all duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Tagline */}
          <div className="mt-8 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A227]/30" aria-hidden="true" />
            <span className="text-white/25 text-[11px] tracking-[0.2em] uppercase flex items-center gap-1.5">
              La confiance, rendue mathématique <ArrowUpRight size={12} className="text-[#C9A227]/50" />
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A227]/30" aria-hidden="true" />
          </div>
        </div>
      </div>
    </footer>
  );
}
