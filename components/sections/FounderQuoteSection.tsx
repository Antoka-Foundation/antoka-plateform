import Link from 'next/link';
import { founderQuoteContent } from '@/models/content/founder-quote';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Quote, UserRound, ArrowRight } from 'lucide-react';

const trustIndicators = [
  'Offline-first',
  'Conforme CMIL',
  'Souveraineté des données',
  'Pilote accompagné',
];

export function FounderQuoteSection() {
  const { quote, founders } = founderQuoteContent;

  return (
    <section id="fondateur" className="min-h-screen py-12 flex flex-col justify-center bg-[#0A1128] relative overflow-hidden">
      {/* Gold halo */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse, rgba(201,162,39,0.08) 0%, rgba(201,162,39,0.03) 40%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          {/* Quote icon */}
          <div className="flex justify-center mb-5">
            <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/20 flex items-center justify-center">
              <Quote size={18} className="text-[#C9A227]" />
            </div>
          </div>

          {/* Quote */}
          <blockquote
            className="text-lg sm:text-xl font-medium text-white/80 leading-relaxed mb-10 text-balance"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            &ldquo;{quote}&rdquo;
          </blockquote>
        </ScrollReveal>

        {/* Founders — centered rounded rectangle cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5 max-w-4xl mx-auto mb-10">
          {founders.map((founder, i) => (
            <ScrollReveal key={founder.id} delay={i as 0 | 1 | 2}>
              <div className="group rounded-3xl bg-[#0D1630] border border-[#C9A227]/20 overflow-hidden transition-all duration-300 hover:border-[#C9A227]/50 hover:shadow-[0_0_40px_rgba(201,162,39,0.15)] hover:-translate-y-1 max-w-[320px] mx-auto sm:max-w-none sm:mx-0">
                {/* Photo placeholder */}
                <div className="relative aspect-[3/2] bg-[#0D1630] flex items-center justify-center">
                  {founder.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 rounded-full bg-[#0A1128] border border-dashed border-[#C9A227]/40 flex items-center justify-center">
                        <UserRound size={26} className="text-[#C9A227]/50" />
                      </div>
                      <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/25">
                        Photo à ajouter
                      </span>
                    </div>
                  )}
                  <div className="absolute top-3 left-3 w-6 h-px bg-[#C9A227]/60" aria-hidden="true" />
                  <div className="absolute top-3 right-3 h-6 w-px bg-[#C9A227]/60" aria-hidden="true" />
                </div>

                {/* Info */}
                <div className="p-4 text-center">
                  <div className="text-white font-semibold text-sm mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    {founder.name}
                  </div>
                  <div className="text-[#C9A227] text-[11px] font-medium tracking-wide uppercase">
                    {founder.role}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* ── CTA : Prêt à commencer ? ── */}
        <ScrollReveal>
          <div className="relative pt-8 border-t border-white/10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
              Prêt à commencer ?
            </p>
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 text-balance"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Vérifiez l&apos;identité avec confiance,{' '}
              <br className="hidden sm:block" />
              <span className="gold-gradient">même sans réseau.</span>
            </h2>
            <p className="text-white/50 text-base mb-6 max-w-xl mx-auto leading-relaxed">
              Rejoignez les institutions financières malgaches qui font confiance à Antoka pour leurs processus KYC.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200 shadow-2xl hover:shadow-[#C9A227]/20 hover:-translate-y-0.5"
              >
                Demander une démo d&apos;Antoka
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/produit"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm border border-white/20 text-white hover:bg-white/5 hover:border-white/30 transition-all duration-200"
              >
                Explorer le produit
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-6 text-white/30 text-xs">
              {trustIndicators.map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <span className="text-[#C9A227]">✓</span> {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
