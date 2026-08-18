import type { Metadata } from 'next';
import Link from 'next/link';
import { ecosystemContent } from '@/models/content/ecosystem';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { BackgroundParticles } from '@/components/ui/BackgroundParticles';
import { HeroParticles } from '@/components/sections/HeroParticles';
import { EcosystemPlatform } from '@/components/sections/EcosystemPlatform';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Écosystème — Antoka, Trail & Risk Lens',
  description:
    'Antoka construit une suite d\'outils de confiance pour Madagascar. Découvrez Antoka, disponible dès aujourd\'hui, et nos prochains modules Trail et Risk Lens.',
};

export default function EcosystemePage() {
  const { sectionLabel, title, subtitle } = ecosystemContent;

  return (
    <div className="relative min-h-screen bg-[#0A1128] pt-24">

      {/* ══ Hero ══ */}
      <section className="relative min-h-screen py-20 flex flex-col justify-center overflow-hidden bg-[#0A1128]">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
          <HeroParticles size={640} />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C9A227]" />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227]">
              {sectionLabel}
            </p>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C9A227]" />
          </div>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Outfit, sans-serif', lineHeight: 1.08 }}
          >
            {title.split('brique')[0]}
            <span className="gold-shimmer-text">brique</span>
            <span> par brique</span>
          </h1>
          <p className="text-white/55 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>
      </section>

      {/* ══ Platform ══ */}
      <section className="relative min-h-screen py-20 flex flex-col justify-center bg-[#0D1630]">
        <BackgroundParticles className="absolute inset-0 -z-10" density={4500} maxCount={320} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <ScrollReveal>
            <EcosystemPlatform />
          </ScrollReveal>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="relative min-h-screen py-20 flex flex-col justify-center bg-[#0E1836] overflow-hidden">
        <BackgroundParticles className="absolute inset-0 -z-10" density={4500} maxCount={320} />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse, rgba(201,162,39,0.12) 0%, rgba(201,162,39,0.04) 40%, transparent 70%)',
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Découvrez la première brique :{' '}
            <span className="gold-gradient">Antoka</span>
          </h2>
          <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
            Le moteur de vérification disponible dès aujourd&apos;hui.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200 shadow-2xl hover:shadow-[#C9A227]/20 hover:-translate-y-0.5"
          >
            Demander une démo
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
