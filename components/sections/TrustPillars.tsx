'use client';

import { useRef } from 'react';
import { trustContent } from '@/models/content/trust';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ShieldCheck, Lock, Link2, FileSearch } from 'lucide-react';

const ICONS: Record<string, typeof ShieldCheck> = {
  sovereignty: ShieldCheck,
  minimization: Lock,
  'prodigy-independence': Link2,
  audit: FileSearch,
};

export function TrustPillars() {
  const { pillars } = trustContent;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
      {pillars.map((pillar, i) => {
        const Icon = ICONS[pillar.id] ?? ShieldCheck;
        return <PillarCard key={pillar.id} pillar={pillar} index={i} Icon={Icon} />;
      })}
    </div>
  );
}

function PillarCard({
  pillar,
  index,
  Icon,
}: {
  pillar: (typeof trustContent.pillars)[number];
  index: number;
  Icon: typeof ShieldCheck;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)';
  };

  return (
    <ScrollReveal delay={(index % 4) as 0 | 1 | 2 | 3} className="h-full">
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-transform duration-200 will-change-transform group"
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(201,162,39,0.14) 0%, rgba(59,91,181,0.08) 55%, transparent 75%)',
          }}
          aria-hidden="true"
        />
        {/* Corner accents */}
        <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#C9A227]/30 group-hover:border-[#C9A227]/70 transition-colors" aria-hidden="true" />
        <span className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#C9A227]/30 group-hover:border-[#C9A227]/70 transition-colors" aria-hidden="true" />

        {/* Number */}
        <span
          className="absolute top-4 right-4 font-mono text-xs font-bold tabular-nums text-[#C9A227]/50"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Icon chip */}
        <div className="relative w-14 h-14 mb-5">
          <div className="absolute inset-0 rotate-45 rounded-xl border border-[#C9A227]/30 bg-[#C9A227]/[0.06] transition-all duration-300 group-hover:rotate-[135deg] group-hover:border-[#C9A227]/60 group-hover:bg-[#C9A227]/[0.12]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon
              size={24}
              className="text-[#C9A227] transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        </div>

        <h3
          className="text-lg font-bold text-white mb-2"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          {pillar.title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed">{pillar.description}</p>
      </div>
    </ScrollReveal>
  );
}
