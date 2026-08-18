'use client';

import { useState } from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { Smartphone, CloudOff, Server, Check, X, Zap } from 'lucide-react';

export function OfflineArchitecture() {
  const [mode, setMode] = useState<'local' | 'cloud'>('local');

  const features = [
    { label: 'OCR documentaire', local: true, cloud: false },
    { label: 'Détection de liveness', local: true, cloud: false },
    { label: 'Validation W3C / PRODIGY', local: true, cloud: false },
    { label: 'Base de doublons locale', local: true, cloud: false },
    { label: 'Envoi de la photo brute', local: false, cloud: true },
    { label: 'Dépendance réseau', local: false, cloud: true },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* ── Left: text + toggle ── */}
        <ScrollReveal>
          <div className="flex items-center gap-4 mb-5">
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#C9A227]">
              Architecture
            </span>
            <span className="h-px flex-1 bg-[#C9A227]/15" aria-hidden="true" />
          </div>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-5 text-balance"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Conçu pour le <span className="gold-gradient">offline</span>, pas adapté pour
          </h2>
          <p className="text-white/50 text-lg leading-relaxed mb-8">
            La plupart des solutions KYC envoient une photo vers un serveur cloud. Antoka
            exécute l&apos;OCR, la liveness et la validation cryptographique localement sur
            l&apos;appareil.
          </p>

          {/* Mode toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full border border-white/10 bg-white/[0.03] mb-8">
            <button
              onClick={() => setMode('local')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                mode === 'local'
                  ? 'bg-[#C9A227] text-[#0A1128] shadow-[0_0_20px_rgba(201,162,39,0.3)]'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <Smartphone size={15} />
              Antoka (local)
            </button>
            <button
              onClick={() => setMode('cloud')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                mode === 'cloud'
                  ? 'bg-white text-[#0A1128] shadow-lg'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <Server size={15} />
              KYC cloud classique
            </button>
          </div>

          {/* Feature comparison */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
            {features.map((f) => {
              const on = mode === 'local' ? f.local : f.cloud;
              return (
                <div
                  key={f.label}
                  className={`flex items-center justify-between px-5 py-3.5 text-sm border-b border-white/[0.05] last:border-0 transition-colors duration-300 ${
                    on ? 'bg-[#C9A227]/[0.06]' : ''
                  }`}
                >
                  <span className="text-white/70">{f.label}</span>
                  {on ? (
                    <span className="flex items-center gap-1.5 text-[#C9A227] font-semibold">
                      <Check size={14} />
                      Oui
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-white/30 font-medium">
                      <X size={14} />
                      Non
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* ── Right: animated visual ── */}
        <ScrollReveal delay={1}>
          <div className="relative">
            {/* Glow */}
            <div
              className="absolute inset-8 rounded-3xl bg-[#C9A227]/[0.07] blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative rounded-3xl border border-white/10 bg-[#0A1128] p-6 sm:p-8">
              <div key={mode} className="animate-fade-up">
                {mode === 'local' ? (
                  <LocalVisual />
                ) : (
                  <CloudVisual />
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

function LocalVisual() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#C9A227]/15 border border-[#C9A227]/40 flex items-center justify-center">
          <Smartphone size={20} className="text-[#C9A227]" />
        </div>
        <div>
          <div className="text-white font-semibold text-sm">Appareil de l&apos;agent</div>
          <div className="text-white/40 text-xs">Traitement 100% local</div>
        </div>
        <span className="ml-auto flex items-center gap-1.5 text-[#C9A227] text-xs font-bold px-3 py-1 rounded-full border border-[#C9A227]/40 bg-[#C9A227]/10">
          <Zap size={12} className="animate-pulse" />
          Instantané
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'OCR CIN', pct: 99 },
          { label: 'Liveness', pct: 98 },
          { label: 'W3C PRODIGY', pct: 100 },
          { label: 'Score de risque', pct: 95 },
        ].map((item, i) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 animate-fade-up"
            style={{ animationDelay: `${i * 0.12}s` }}
          >
            <div className="text-white/50 text-[10px] uppercase tracking-wider mb-2">{item.label}</div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-extrabold text-white tabular-nums">{item.pct}%</span>
              <div className="w-14 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C9A227] rounded-full animate-fade-up"
                  style={{ width: `${item.pct}%`, animationDelay: `${0.2 + i * 0.15}s` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-[#C9A227]/20 bg-[#C9A227]/[0.05] px-4 py-3">
        <Check size={16} className="text-[#C9A227]" />
        <span className="text-white/70 text-xs">
          Aucune donnée biométrique brute ne quitte l&apos;appareil
        </span>
      </div>
    </div>
  );
}

function CloudVisual() {
  const boxes = ['Photo brute', 'Doc. scanné', 'Données KYC'];
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
          <Server size={20} className="text-white/80" />
        </div>
        <div>
          <div className="text-white font-semibold text-sm">Serveur cloud distant</div>
          <div className="text-white/40 text-xs">Données en transit</div>
        </div>
      </div>

      {/* Upload animation */}
      <div className="space-y-3">
        {boxes.map((box, i) => (
          <div
            key={box}
            className="flex items-center gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.04] px-4 py-3 animate-fade-up"
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className="w-8 h-8 rounded-lg bg-red-400/10 border border-red-400/30 flex items-center justify-center">
              <CloudOff size={16} className="text-red-400/80" />
            </div>
            <div className="flex-1">
              <div className="text-white/70 text-sm">{box}</div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden mt-1.5">
                <div
                  className="h-full bg-red-400/60 rounded-full animate-fade-up"
                  style={{ width: `${70 + i * 10}%`, animationDelay: `${0.15 + i * 0.15}s` }}
                />
              </div>
            </div>
            <span className="text-white/30 text-[10px] font-mono tabular-nums">
              {Math.floor(2.4 + i * 1.8)} Mo
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.05] px-4 py-3">
        <X size={16} className="text-red-400" />
        <span className="text-white/70 text-xs">
          Bloqué en zone sans réseau — dépendance à la connectivité
        </span>
      </div>
    </div>
  );
}
