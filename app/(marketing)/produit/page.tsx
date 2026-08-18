import type { Metadata } from 'next';
import Link from 'next/link';
import { modulesContent } from '@/models/content/modules';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ModuleShowcase } from '@/components/sections/ModuleShowcase';
import { ProductHeroDemo } from '@/components/sections/ProductHeroDemo';
import { ArrowRight, Check, QrCode, Rocket, ShieldCheck, WifiOff } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Produit — Modules fonctionnels d\'Antoka',
  description:
    'Découvrez en détail les 6 modules d\'Antoka : capture documentaire, OCR spécialisé, vérification QR PRODIGY, scoring de fiabilité, offline-first et écosystème Antoka.',
};

const marqueeItems = [
  'CIN verte',
  'PRODIGY biométrique',
  'OCR hors-ligne',
  'Scoring de fiabilité',
  'Trust Trail',
  'Conformité CMIL',
  'W3C Verified Credentials',
];

const heroTrust = [
  { icon: <Check size={12} />, label: '6 modules' },
  { icon: <WifiOff size={12} />, label: '100% offline' },
  { icon: <QrCode size={12} />, label: 'PRODIGY W3C' },
];

export default function ProduitPage() {
  const { modules } = modulesContent;

  return (
    <div className="relative min-h-screen bg-[#070D1F] text-white">
      {/* ══ Hero ══ */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* Backdrop aurora + grid */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-40 -left-32 w-[720px] h-[720px] rounded-full bg-[#C9A227]/[0.07] blur-[120px] animate-aurora-spin" />
          <div
            className="absolute -bottom-56 -right-32 w-[840px] h-[840px] rounded-full bg-[#3B5BB5]/[0.16] blur-[140px] animate-aurora-spin"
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
              Antoka — Suite de vérification d&apos;identité
            </div>

            <h1
              className="text-4xl sm:text-5xl xl:text-6xl font-bold text-white mb-6 text-balance"
              style={{ fontFamily: 'Outfit, sans-serif', lineHeight: 1.04 }}
            >
              La vérification d&apos;identité,{' '}
              <span className="gold-shimmer-text">fiable jusqu&apos;à la zone blanche</span>
            </h1>
            <p className="text-white/55 text-lg sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9">
              Six modules complémentaires — capture, OCR, PRODIGY, scoring, offline et
              audit — qui travaillent ensemble, sur l&apos;appareil, sans réseau.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-9">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200 shadow-2xl hover:shadow-[#C9A227]/25 hover:-translate-y-0.5"
              >
                Demander une démo
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="#modules"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base border border-white/15 text-white hover:bg-white/5 hover:border-white/25 transition-all duration-200"
              >
                Explorer les modules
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

          {/* Live demo */}
          <ScrollReveal delay={1} className="relative lg:justify-self-center">
            <ProductHeroDemo />

            {/* Floating proof chips */}
            <div className="absolute -left-8 top-8 hidden xl:flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0D1630]/90 backdrop-blur px-4 py-2.5 shadow-2xl animate-float-slow">
              <span className="w-7 h-7 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/30 flex items-center justify-center">
                <Check size={13} className="text-[#C9A227]" />
              </span>
              <span className="text-xs font-semibold text-white">CIN vérifiée</span>
            </div>
            <div className="absolute -right-10 top-1/3 hidden xl:flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0D1630]/90 backdrop-blur px-4 py-2.5 shadow-2xl animate-float-slower">
              <span className="w-7 h-7 rounded-full bg-[#3B5BB5]/25 border border-[#3B5BB5]/40 flex items-center justify-center">
                <QrCode size={13} className="text-white" />
              </span>
              <span className="text-xs font-semibold text-white">QR PRODIGY confirmé</span>
            </div>
            <div className="absolute -left-6 bottom-10 hidden xl:flex items-center gap-2 rounded-2xl border border-white/10 bg-[#0D1630]/90 backdrop-blur px-4 py-2.5 shadow-2xl animate-float-slow" style={{ animationDelay: '-3s' }}>
              <span className="w-7 h-7 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/30 flex items-center justify-center">
                <WifiOff size={13} className="text-[#C9A227]" />
              </span>
              <span className="text-xs font-semibold text-white">0 réseau requis</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ══ Marquee ══ */}
      <div className="relative border-y border-white/5 bg-[#0A1128]/70 py-3 overflow-hidden" aria-hidden="true">
        <div className="animate-marquee flex w-max items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              {item}
              <span className="text-[#C9A227]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ══ Bento guarantees ══ */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden border-t border-white/5 py-16">
        <div
          className="absolute -top-40 right-0 h-[480px] w-[640px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(closest-side, rgba(59,91,181,0.16), transparent 72%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <ScrollReveal className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
              Les garanties
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-balance"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Pensez <span className="text-[#C9A227]">infrastructure</span>,
              pas seulement scan
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Chaque brique est éprouvée sur le terrain : réseau instable, fichiers
              abîmés, délais courts.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4">
            {/* A — Offline-first (large) */}
            <ScrollReveal className="lg:col-span-2 lg:row-span-2">
              <div className="group relative h-full rounded-3xl border border-white/10 bg-gradient-to-br from-[#0D1630] to-[#0A1128] p-7 overflow-hidden transition-all duration-300 hover:border-[#C9A227]/40 hover:-translate-y-1">
                <div
                  className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#3B5BB5]/20 blur-3xl transition-opacity duration-300 group-hover:opacity-150"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="flex w-12 h-12 rounded-2xl bg-[#3B5BB5]/20 border border-[#3B5BB5]/30 text-white items-center justify-center">
                    <WifiOff size={22} />
                  </span>
                  <h3
                    className="mt-6 text-2xl font-bold text-white"
                    style={{ fontFamily: 'Outfit, sans-serif' }}
                  >
                    100% offline-first
                  </h3>
                  <p className="mt-3 text-white/50 text-sm leading-relaxed max-w-md">
                    OCR, vérification cryptographique PRODIGY et bases de doublons
                    tournent sur l&apos;appareil. Vos agents continuent de certifier
                    des identités même en zone blanche, sans aucune dépendance réseau.
                  </p>

                  {/* Signal bars — offline resiliency */}
                  <div className="mt-7 flex items-end gap-2 h-16">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className={`w-3.5 rounded-full ${i === 0 ? 'bg-white/10' : 'bg-gradient-to-t from-[#C9A227]/40 to-[#C9A227]'}`}
                        style={{ height: `${i * 10 + 12}px`, animation: `pulse-gold ${2 + i * 0.4}s ease infinite` }}
                      />
                    ))}
                    <span className="ml-3 self-center text-[11px] font-semibold text-white/45">
                      moteurs locaux actifs
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* B — Crypto locale */}
            <ScrollReveal delay={1}>
              <div className="group relative h-full rounded-3xl border border-white/10 bg-white/[0.02] p-6 overflow-hidden transition-all duration-300 hover:border-[#C9A227]/40 hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  <span className="flex w-11 h-11 rounded-xl bg-[#C9A227]/[0.12] border border-[#C9A227]/25 text-[#C9A227] items-center justify-center">
                    <QrCode size={20} />
                  </span>
                  <QrCode size={56} className="text-[#C9A227]/15 animate-spin-slow" />
                </div>
                <h3
                  className="mt-5 text-lg font-bold text-white"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Crypto locale
                </h3>
                <p className="mt-2 text-white/50 text-sm leading-relaxed">
                  Vérification W3C PRODIGY effectuée sur l&apos;appareil, signature scellée sur place.
                </p>
              </div>
            </ScrollReveal>

            {/* C — Conforme CMIL */}
            <ScrollReveal delay={2}>
              <div className="group relative h-full rounded-3xl border border-white/10 bg-white/[0.02] p-6 overflow-hidden transition-all duration-300 hover:border-[#C9A227]/40 hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  <span className="flex w-11 h-11 rounded-xl bg-[#C9A227]/[0.12] border border-[#C9A227]/25 text-[#C9A227] items-center justify-center">
                    <ShieldCheck size={20} />
                  </span>
                  <span className="relative flex w-4 h-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-60" />
                    <span className="relative inline-flex rounded-full w-4 h-4 bg-[#C9A227]" />
                  </span>
                </div>
                <h3
                  className="mt-5 text-lg font-bold text-white"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Conforme CMIL
                </h3>
                <p className="mt-2 text-white/50 text-sm leading-relaxed">
                  Piste d&apos;audit signée et horodatée pour le régulateur.
                </p>
              </div>
            </ScrollReveal>

            {/* D — Intégration rapide */}
            <ScrollReveal delay={3} className="lg:col-span-2">
              <div className="group relative h-full rounded-3xl border border-white/10 bg-white/[0.02] p-6 overflow-hidden transition-all duration-300 hover:border-[#C9A227]/40 hover:-translate-y-1">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <span className="flex w-11 h-11 rounded-xl bg-[#C9A227]/[0.12] border border-[#C9A227]/25 text-[#C9A227] items-center justify-center">
                      <Rocket size={20} />
                    </span>
                    <h3
                      className="mt-5 text-lg font-bold text-white"
                      style={{ fontFamily: 'Outfit, sans-serif' }}
                    >
                      Intégration rapide
                    </h3>
                    <p className="mt-2 text-white/50 text-sm leading-relaxed">
                      API REST et SDK Android / iOS — pilote en quelques semaines.
                    </p>
                  </div>
                  <div className="hidden sm:block flex-shrink-0 rounded-xl bg-[#0A1128] border border-white/10 p-3.5 font-mono text-[11px] leading-relaxed shadow-lg">
                    <div><span className="text-[#C9A227]">const</span> <span className="text-white">antoka</span> = <span className="text-[#C9A227]">new</span> <span className="text-white/90">Antoka</span>();</div>
                    <div className="text-white/70">antoka.<span className="text-[#C9A227]">verify</span>({'{'}</div>
                    <div className="pl-3 text-white/50">document, mode: <span className="text-[#C9A227]">{`'offline'`}</span></div>
                    <div className="text-white/70">{'}'}).then(<span className="text-[#C9A227]">{`'certify'`}</span>);</div>
                    <div className="mt-1 flex items-center gap-1.5 text-[10px] text-[#C9A227]">
                      <span className="inline-block w-1.5 h-3 bg-[#C9A227]/80 animate-pulse" style={{ animationDuration: '1s' }} />
                      ✓ 200 OK
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ══ Interactive modules showcase ══ */}
      <section
        id="modules"
        className="relative min-h-screen flex flex-col justify-center overflow-hidden border-t border-white/5 scroll-mt-24"
      >
        <div
          className="absolute -bottom-40 left-1/2 -translate-x-1/2 h-[520px] w-[980px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(closest-side, rgba(201,162,39,0.09), transparent 72%)' }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <ScrollReveal className="text-center mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
              Les modules
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-balance"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Une suite modulaire,{' '}
              <span className="text-[#C9A227]">6 briques de confiance</span>
            </h2>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              Parcourez les six briques, module par module — utilisez les flèches.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <ModuleShowcase modules={modules} />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
