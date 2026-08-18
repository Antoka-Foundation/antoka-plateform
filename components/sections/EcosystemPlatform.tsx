'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ecosystemContent } from '@/models/content/ecosystem';
import { CheckCircle2, Lock, AlertTriangle, ArrowRight, Check } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  verify: <CheckCircle2 size={22} />,
  trail: <Lock size={22} />,
  risklens: <AlertTriangle size={22} />,
};

const colorMap: Record<
  string,
  { ring: string; text: string; glow: string; chip: string; bar: string }
> = {
  gold: {
    ring: 'border-[#C9A227]/60',
    text: 'text-[#C9A227]',
    glow: 'shadow-[0_0_40px_rgba(201,162,39,0.25)]',
    chip: 'bg-[#C9A227]/15 border-[#C9A227]/40',
    bar: 'bg-[#C9A227]',
  },
  blue: {
    ring: 'border-white/15',
    text: 'text-white/60',
    glow: 'shadow-[0_0_40px_rgba(15,26,58,0.5)]',
    chip: 'bg-[#0A1128]/80 border-white/10',
    bar: 'bg-[#0A1128]',
  },
  purple: {
    ring: 'border-purple-400/60',
    text: 'text-purple-400',
    glow: 'shadow-[0_0_40px_rgba(192,132,252,0.25)]',
    chip: 'bg-purple-400/15 border-purple-400/40',
    bar: 'bg-purple-400',
  },
};

const stackOrder = ['verify', 'trail', 'risklens'];

export function EcosystemPlatform() {
  const { modules } = ecosystemContent;
  const [activeId, setActiveId] = useState('verify');

  const active = modules.find((m) => m.id === activeId)!;
  const activeColors = colorMap[active.color] ?? colorMap.gold;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* ── Left: the platform tower ── */}
      <div className="relative mx-auto w-full max-w-md">
        {/* Tower spine with flowing data */}
        <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-px bg-white/[0.06] overflow-hidden">
          <div
            className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-[#C9A227]/60 to-transparent animate-flow-down"
            style={{ animationDuration: '2.6s' }}
          />
        </div>

        <div className="relative space-y-5">
          {stackOrder.map((id, i) => {
            const mod = modules.find((m) => m.id === id)!;
            const colors = colorMap[mod.color] ?? colorMap.gold;
            const isActive = activeId === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveId(mod.id)}
                className={`relative w-full text-left rounded-2xl border p-5 sm:p-6 backdrop-blur-sm transition-all duration-300 ${
                  isActive
                    ? `${colors.ring} ${colors.glow} bg-white/[0.05] -translate-y-1`
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                }`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`relative w-12 h-12 shrink-0 rounded-xl border flex items-center justify-center transition-all duration-300 ${
                      isActive ? `${colors.chip} ${colors.text}` : 'border-white/10 bg-white/[0.03] text-white/50'
                    }`}
                  >
                    {iconMap[mod.id]}
                    {isActive && (
                      <span
                        className={`absolute -inset-1 rounded-xl border ${colors.ring} animate-ping opacity-30`}
                        style={{ animationDuration: '2.5s' }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold text-lg truncate" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {mod.name}
                      </span>
                      {mod.comingSoon ? (
                        <span className="shrink-0 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border border-dashed border-white/20 text-white/40">
                          Bientôt
                        </span>
                      ) : (
                        <span className="shrink-0 text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full bg-[#C9A227] text-[#0A1128]">
                          Disponible
                        </span>
                      )}
                    </div>
                    <div className={`text-xs font-semibold tracking-wide ${colors.text}`}>
                      {mod.tagline}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Ground line */}
        <div className="mt-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A227]/40" aria-hidden="true" />
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#C9A227]/60">
            Plateforme
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A227]/40" aria-hidden="true" />
        </div>
      </div>

      {/* ── Right: detail panel ── */}
      <div key={activeId} className="animate-fade-up">
        <div className="relative rounded-3xl border border-white/10 bg-[#0A1128] p-8 sm:p-10 overflow-hidden">
          <div
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 20% 0%, rgba(201,162,39,0.10) 0%, transparent 60%)',
            }}
            aria-hidden="true"
          />

          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${activeColors.chip} ${activeColors.text}`}>
                {iconMap[active.id]}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  {active.name}
                </h2>
                <div className={`text-sm font-semibold ${activeColors.text}`}>{active.tagline}</div>
              </div>
              <span className="ml-auto font-mono text-xs text-white/25">0{stackOrder.indexOf(active.id) + 1}/03</span>
            </div>

            <p className="text-white/55 text-sm leading-relaxed mb-7">{active.description}</p>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {active.features.map((f, i) => (
                <li
                  key={f}
                  className="flex items-start gap-3 text-sm text-white/75 animate-fade-up"
                  style={{ animationDelay: `${0.1 + i * 0.12}s` }}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 shrink-0 rounded-full border flex items-center justify-center ${activeColors.chip}`}
                  >
                    <Check size={11} className={activeColors.text} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            {/* Progress hint for coming soon */}
            {active.comingSoon ? (
              <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-white/50 font-semibold tracking-wide uppercase">
                    En développement
                  </span>
                  <span className="text-white/30 font-mono">+65%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${activeColors.bar}`}
                    style={{ width: '65%' }}
                  />
                </div>
                <p className="text-white/35 text-xs mt-3 leading-relaxed">
                  Ce module complète la suite à mesure de la croissance de l&apos;écosystème.
                </p>
              </div>
            ) : (
              <Link
                href="/produit"
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-[#C9A227] text-[#0A1128] hover:bg-[#D8B94C] transition-all duration-200 hover:shadow-[0_0_30px_rgba(201,162,39,0.3)]"
              >
                Explorer le produit
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
