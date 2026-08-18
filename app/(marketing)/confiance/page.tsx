import type { Metadata } from 'next';
import Link from 'next/link';
import { trustContent } from '@/models/content/trust';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { TrustPillars } from '@/components/sections/TrustPillars';
import { OfflineArchitecture } from '@/components/sections/OfflineArchitecture';
import { TrustSeal } from '@/components/sections/TrustSeal';
import { ArrowRight, Fingerprint, Lock, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Confiance & Souveraineté — Antoka',
  description:
    'Souveraineté des données, minimisation, offline-first et conformité CMIL. Découvrez comment Antoka protège les données des citoyens malgaches.',
};

const heroTrust = [
  { icon: <Lock size={12} />, label: 'Zéro exfiltration' },
  { icon: <Fingerprint size={12} />, label: 'Biométrie locale' },
  { icon: <ShieldCheck size={12} />, label: 'CMIL' },
];

export default function ConfiancePage() {
  const { sectionLabel, title, description } = trustContent;

  return (
    <div className="relative min-h-screen bg-[#070D1F] text-white">
      {/* ══ Hero ══ */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* Backdrop aurora + grid */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-40 -right-32 w-[720px] h-[720px] rounded-full bg-[#C9A227]/[0.07] blur-[120px] animate-aurora-spin" />
          <div
            className="absolute -bottom-56 -left-32 w-[840px] h-[840px] rounded-full bg-[#3B5BB5]/[0.16] blur-[140px] animate-aurora-spin"
            style={{ animationDelay: '-12s' }}
          />
          <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:64px_64px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-[1.05fr_0.95fr] gap-14 lg:gap-10 items-center">
          {/* Text */}
          <ScrollReveal className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C9A227]/30 bg-[#C9A227]/[0.06] text-[#C9A227] text-xs font-semibold mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9A227]" />
              </span>
              {sectionLabel}
            </div>

            <h1
              className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white mb-6 text-balance"
              style={{ fontFamily: 'Outfit, sans-serif', lineHeight: 1.04 }}
            >
              {title.split('conçue')[0]}
              <span className="gold-shimmer-text">conçue</span>
              <span> pour Madagascar</span>
            </h1>
            <p className="text-white/55 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9">
              {description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-9">
              <Link
                href="#piliers"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200 shadow-2xl hover:shadow-[#C9A227]/25 hover:-translate-y-0.5"
              >
                Découvrir les engagements
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base border border-white/15 text-white hover:bg-white/5 hover:border-white/25 transition-all duration-200"
              >
                Parler de votre conformité
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {heroTrust.map((t) => (
                <span
                  key={t.label}
                  className="flex items-center gap-1.5 text-[11px] font-semibold text-white/50 border border-white/10 rounded-full px-3 py-1.5"
                >
                  <span className="text-[#C9A227]">{t.icon}</span>
                  {t.label}
                </span>
              ))}
            </div>
          </ScrollReveal>

          {/* Trust seal */}
          <ScrollReveal delay={1} className="relative lg:justify-self-center">
            <TrustSeal />
          </ScrollReveal>
        </div>
      </section>

      {/* ══ Headline + Pillars ══ */}
      <section
        id="piliers"
        className="relative min-h-screen flex flex-col justify-center overflow-hidden border-t border-white/5 py-16"
      >
        <div
          className="absolute -top-40 left-0 h-[480px] w-[640px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(closest-side, rgba(59,91,181,0.16), transparent 72%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <ScrollReveal className="max-w-3xl mx-auto text-center mb-14">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
              Les piliers
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 text-balance"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              {trustContent.headline}
            </h2>
            <p className="text-white/50 text-lg leading-relaxed">
              Quatre engagements structurels fondent notre approche de la confiance.
            </p>
          </ScrollReveal>

          <TrustPillars />
        </div>
      </section>

      {/* ══ Offline architecture ══ */}
      <section
        id="offline"
        className="relative min-h-screen flex flex-col justify-center overflow-hidden border-t border-white/5 py-16"
      >
        <div
          className="absolute -bottom-40 right-0 h-[520px] w-[980px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(closest-side, rgba(201,162,39,0.09), transparent 72%)' }}
          aria-hidden="true"
        />
        <OfflineArchitecture />
      </section>

      {/* ══ CTA ══ */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[540px] rounded-full animate-aurora-spin opacity-70"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(59,91,181,0.20), rgba(201,162,39,0.20), transparent 55%, rgba(59,91,181,0.20))',
              filter: 'blur(70px)',
            }}
          />
          <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:64px_64px]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-5">
            Votre couche de confiance
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 text-balance"
            style={{ fontFamily: 'Outfit, sans-serif', lineHeight: 1.05 }}
          >
            Échangeons sur{' '}
            <span className="gold-gradient">votre conformité</span>
          </h2>
          <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto">
            Discutons de vos exigences réglementaires et de la meilleure façon
            d&apos;orchestrer votre couche de confiance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-9 py-4 rounded-xl font-semibold text-base bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200 shadow-2xl animate-pulse-gold hover:shadow-[#C9A227]/25 hover:-translate-y-0.5"
            >
              Échanger sur la conformité
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/ecosysteme"
              className="inline-flex items-center gap-2 px-9 py-4 rounded-xl font-semibold text-base border border-white/15 text-white hover:bg-white/5 hover:border-white/25 transition-all duration-200"
            >
              Voir l&apos;écosystème
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
