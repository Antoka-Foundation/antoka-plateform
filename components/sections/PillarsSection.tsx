import Link from 'next/link';
import { pillarsContent } from '@/models/content/pillars';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Camera, ShieldCheck, BarChart3, GitMerge, Database } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  camera: <Camera size={28} className="text-[#C9A227]" />,
  'shield-check': <ShieldCheck size={28} className="text-[#C9A227]" />,
  'chart-bar': <BarChart3 size={28} className="text-[#C9A227]" />,
  'git-merge': <GitMerge size={28} className="text-[#C9A227]" />,
  database: <Database size={28} className="text-[#C9A227]" />,
};

export function PillarsSection() {
  const { sectionLabel, title, subtitle, cta, pillars } = pillarsContent;

  return (
    <section id="piliers" className="min-h-screen py-20 flex flex-col justify-center bg-[#0D1630]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
            {sectionLabel}
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 text-balance"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {title}
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.id} delay={(i + 1) as 1 | 2 | 3}>
              <div className="relative bg-[#0A1128] rounded-2xl p-8 border border-[#C9A227]/15 card-hover group h-full flex flex-col">
                {/* Top gold accent line */}
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C9A227]/40 to-transparent" />

                <div className="w-14 h-14 rounded-xl bg-[#C9A227]/10 flex items-center justify-center mb-6 group-hover:bg-[#C9A227]/15 transition-colors">
                  {iconMap[pillar.icon]}
                </div>
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {pillar.title}
                </h3>
                <p className="text-white/55 text-sm leading-relaxed flex-1">
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="text-center">
          <Link
            href={cta.href}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            {cta.label} →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
