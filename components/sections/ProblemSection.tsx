import { problemContent } from '@/models/content/problem';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Database, Hand, Search, Hourglass } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  '🗄️': <Database className="text-[#C9A227]" size={24} strokeWidth={1.5} />,
  '✋': <Hand className="text-[#C9A227]" size={24} strokeWidth={1.5} />,
  '🔍': <Search className="text-[#C9A227]" size={24} strokeWidth={1.5} />,
  '⏳': <Hourglass className="text-[#C9A227]" size={24} strokeWidth={1.5} />,
};

// Deep navy glass cards, diluted gold glows — a fresh take on the light section
const cardBackgrounds = [
  'bg-gradient-to-br from-[#0A1128] via-[#0F1B3D] to-[#16244F]',
  'bg-gradient-to-bl from-[#0D1733] via-[#0A1128] to-[#1A2A5C]',
  'bg-gradient-to-tr from-[#12204A] via-[#0A1128] to-[#0D1733]',
  'bg-gradient-to-br from-[#0B1430] via-[#12204A] to-[#0A1128]',
];

export function ProblemSection() {
  const { sectionLabel, title, subtitle, facts } = problemContent;

  return (
    <section id="probleme" className="min-h-screen py-20 flex flex-col justify-center bg-[#F7F4EF] relative border-t border-black/5 overflow-hidden">
      {/* Texture stucco/plaster en fond */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply" 
           style={{ backgroundImage: 'url(/stucco-bg.png)', backgroundSize: '400px 400px', backgroundRepeat: 'repeat' }} 
      />
      {/* Gradient pour adoucir le haut et le bas de la texture */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#F7F4EF]/60 via-transparent to-[#F7F4EF]/80 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-4">
            {sectionLabel}
          </p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#171717] mb-6 text-balance tracking-tight"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {title}
          </h2>
          <p className="text-[#5C5C5C] text-lg max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </ScrollReveal>

        {/* Boutons style "Pillules" pour casser l'espace blanc (comme sur didit.me) */}
        <ScrollReveal className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
          <div className="px-5 py-2.5 bg-white border border-black/5 shadow-sm text-[#171717] text-sm font-semibold rounded-full cursor-default">
            Voir les points de friction
          </div>
          <a href="/produit" className="text-sm font-semibold text-[#171717] hover:text-[#C9A227] transition-colors flex items-center gap-1.5 group">
            Comment nous les résolvons 
            <span className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform text-[#C9A227] font-bold">↗</span>
          </a>
        </ScrollReveal>

        {/* 4-column Grid matching the requested style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {facts.map((fact, i) => (
            <ScrollReveal key={fact.id} delay={(i % 4) as 0 | 1 | 2 | 3}>
              <div className="flex flex-col group cursor-default">
                {/* Visual Card */}
                <div 
                  className={`w-full max-w-[320px] mx-auto sm:max-w-none sm:mx-0 h-40 sm:h-52 rounded-3xl mb-6 relative overflow-hidden flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-1 border border-white/10 shadow-[0_10px_35px_rgb(10,17,40,0.35)] ${cardBackgrounds[i % 4]}`}
                >
                  {/* Gold + navy glow blobs for the mesh effect */}
                  <div className="absolute inset-0 opacity-60 mix-blend-screen filter blur-2xl">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-[#C9A227]/35 rounded-full mix-blend-screen filter blur-xl animate-pulse" style={{ animationDuration: '4s' }} />
                    <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#3B5BB5]/50 rounded-full mix-blend-screen filter blur-xl animate-pulse" style={{ animationDuration: '6s' }} />
                  </div>

                  {/* Centered Icon Box */}
                  <div className="relative z-10 w-16 h-16 bg-white/[0.08] border border-[#C9A227]/30 rounded-2xl backdrop-blur-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    {iconMap[fact.icon] || <span className="text-2xl">{fact.icon}</span>}
                  </div>
                </div>

                {/* Content */}
                <h3
                  className="text-lg font-bold text-[#0A1128] mb-3 tracking-tight"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  {fact.label}
                </h3>
                <p className="text-[#5C5C5C] text-sm leading-relaxed">
                  {fact.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
