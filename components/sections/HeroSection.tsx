import Link from 'next/link';
import { heroContent } from '@/models/content/hero';
import { ArrowUpRight } from 'lucide-react';
import { HeroParticles } from '@/components/sections/HeroParticles';
import { TrustedLogo } from '@/components/ui/TrustedLogo';

export function HeroSection() {
  const { headline, headlineLine2, subheadline, primaryCta, secondaryCta, badge, trustedByLabel, trustedByLogos } = heroContent;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0A1128]"
    >
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
        <HeroParticles size={720} />
      </div>
      <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 text-center w-full">
        {/* Overhead small text (badge) */}
        <div className="text-white/50 text-[11px] font-bold tracking-[0.2em] uppercase mb-8 animate-fade-in">
          {badge}
        </div>

        {/* H1 */}
        <h1
          className="text-5xl sm:text-6xl md:text-[76px] font-bold tracking-tight text-white mb-8 animate-fade-up leading-[1.05]"
          style={{ fontFamily: 'Outfit, sans-serif', animationDelay: '0.1s' }}
        >
          {headline} <span className="text-[#C9A227]">{headlineLine2}</span>
        </h1>

        {/* Subheadline */}
        <p
          className="text-base sm:text-lg text-white/70 max-w-[650px] mx-auto mb-10 leading-[1.7] animate-fade-up font-medium"
          style={{ animationDelay: '0.2s' }}
        >
          {subheadline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <Link
            href={primaryCta.href}
            id="hero-cta-primary"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200"
          >
            {primaryCta.label}
            <ArrowUpRight size={16} className="text-[#0A1128]/80 group-hover:text-[#0A1128] transition-colors" />
          </Link>
          <Link
            href={secondaryCta.href}
            id="hero-cta-secondary"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200"
          >
            {secondaryCta.label}
            <ArrowUpRight size={16} className="text-white/60 group-hover:text-white transition-colors" />
          </Link>
        </div>

        {/* "SOUTENU PAR" / "Trusted By" */}
        <div className="mt-28 animate-fade-in flex flex-col items-center" style={{ animationDelay: '0.5s' }}>
          <p className="text-white/40 text-[10px] tracking-[0.15em] uppercase font-bold mb-8">
            {trustedByLabel}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {trustedByLogos.map((logo) => (
              <TrustedLogo key={logo.name} name={logo.name} src={logo.image} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
