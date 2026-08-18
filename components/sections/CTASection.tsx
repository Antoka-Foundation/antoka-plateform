import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function CTASection() {
  return (
    <section id="cta-final" className="min-h-screen py-20 flex flex-col justify-center bg-[#0A1128] relative overflow-hidden">
      {/* Gold halo */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(201,162,39,0.1) 0%, rgba(201,162,39,0.04) 40%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-4">
            Prêt à commencer ?
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-balance"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Vérifiez l&apos;identité avec confiance,{' '}
            <br className="hidden sm:block" />
            <span className="gold-gradient">même sans réseau.</span>
          </h2>
          <p className="text-white/50 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Rejoignez les institutions financières malgaches qui font confiance à Antoka pour leurs processus KYC.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              id="cta-final-primary"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200 shadow-2xl hover:shadow-[#C9A227]/20 hover:-translate-y-0.5"
            >
              Demander une démo d&apos;Antoka
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/produit"
              id="cta-final-secondary"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base border border-white/20 text-white hover:bg-white/5 hover:border-white/30 transition-all duration-200"
            >
              Explorer le produit
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/30 text-xs">
            {['Offline-first', 'Conforme CMIL', 'Souveraineté des données', 'Pilote accompagné'].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <span className="text-[#C9A227]">✓</span> {item}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
