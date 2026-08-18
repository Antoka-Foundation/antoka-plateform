import { proofNumbersContent } from '@/models/content/proof-numbers';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function ProofNumbersSection() {
  const { sectionLabel, title, numbers } = proofNumbersContent;

  return (
    <section id="chiffres" className="py-24 bg-[#0A1128] relative overflow-hidden">
      {/* Animated beige → navy gradient */}
      <div
        className="absolute inset-0 animate-gradient-flow pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(120deg, #F7F4EF 0%, #D8B94C 30%, #0A1128 70%, #0A1128 100%)',
        }}
        aria-hidden="true"
      />
      {/* Soft navy veil so the white text stays readable on the beige side */}
      <div className="absolute inset-0 bg-[#0A1128]/55 pointer-events-none" aria-hidden="true" />
      {/* Gold accent glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(201,162,39,0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
            {sectionLabel}
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {title}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {numbers.map((num, i) => (
            <ScrollReveal key={num.id} delay={(i % 4) as 0 | 1 | 2 | 3} className="text-center">
              <div className="relative">
                {/* Separator */}
                {i > 0 && (
                  <div
                    className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-16 bg-[#C9A227]/15"
                    aria-hidden="true"
                  />
                )}
                <div
                  className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#C9A227] mb-2"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {num.value}
                </div>
                <div className="text-white font-semibold text-sm mb-1">{num.label}</div>
                {num.sublabel && (
                  <div className="text-white/60 text-xs leading-relaxed max-w-[160px] mx-auto">
                    {num.sublabel}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
