import { howItWorksContent } from '@/models/content/how-it-works';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CheckCircle } from 'lucide-react';

export function HowItWorksSection() {
  const { sectionLabel, title, subtitle, steps } = howItWorksContent;

  return (
    <section id="comment-ca-marche" className="min-h-screen py-20 flex flex-col justify-center bg-[#F2F1EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
            {sectionLabel}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#171717] mb-4 text-balance"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {title}
          </h2>
          <p className="text-[#5C5C5C] text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <ScrollReveal key={step.id} delay={(i + 1) as 1 | 2 | 3}>
              <div
                className={`relative rounded-2xl p-8 h-full flex flex-col ${
                  step.highlighted
                    ? 'bg-[#0A1128] border-2 border-[#C9A227]/50 shadow-2xl scale-[1.02]'
                    : 'bg-white border border-[#E2E0DC]'
                }`}
              >
                {step.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-[#C9A227] text-[#0A1128] text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                      Recommandé
                    </span>
                  </div>
                )}

                <div
                  className={`text-5xl font-extrabold mb-4 leading-none ${
                    step.highlighted ? 'text-[#C9A227]' : 'text-[#E2E0DC]'
                  }`}
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                  aria-hidden="true"
                >
                  {step.step}
                </div>

                <h3
                  className={`text-xl font-bold mb-3 ${step.highlighted ? 'text-white' : 'text-[#171717]'}`}
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {step.title}
                </h3>

                <p
                  className={`text-sm leading-relaxed mb-6 flex-1 ${
                    step.highlighted ? 'text-white/60' : 'text-[#5C5C5C]'
                  }`}
                >
                  {step.description}
                </p>

                <ul className="space-y-2">
                  {step.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <CheckCircle
                        size={14}
                        className={`flex-shrink-0 mt-0.5 ${
                          step.highlighted ? 'text-[#C9A227]' : 'text-[#C9A227]'
                        }`}
                      />
                      <span
                        className={`text-xs ${
                          step.highlighted ? 'text-white/70' : 'text-[#5C5C5C]'
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
