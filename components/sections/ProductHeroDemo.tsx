'use client';

import { useEffect, useState } from 'react';
import { useInView } from '@/components/sections/ModuleMockups';
import { Check, QrCode, ShieldCheck, WifiOff } from 'lucide-react';

const QR_PATH =
  'M3 3h7v7H3V3zm2 2v3h3V5H5zm9-2h7v7h-7V3zm2 2v3h3V5h-3zM3 14h7v7H3v-7zm2 2v3h3v-3H5zm9-3h2v1h-2v-1zm-2 0h1v2h-1v-2zm4 1h2v1h-2v-1zm-2 1h1v2h-1v-2zm3 1h2v2h-2v-2zm-3 0h1v2h-1v-2zm3 2h2v2h-2v-2z';

export function ProductHeroDemo() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const target = 94;
    const duration = 1400;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setScore(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <div ref={ref} className="relative w-full max-w-md mx-auto">
      {/* Glow */}
      <div
        className="absolute inset-0 rounded-[2rem] blur-3xl opacity-60"
        style={{ background: 'radial-gradient(closest-side, rgba(201,162,39,0.16), transparent 75%)' }}
        aria-hidden="true"
      />

      {/* Rotating conic rings */}
      <div
        className="absolute -inset-px rounded-[2rem] opacity-40 animate-spin-slow"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0%, rgba(201,162,39,0.5) 10%, transparent 28%, transparent 52%, rgba(59,91,181,0.55) 62%, transparent 82%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -inset-px rounded-[2rem] opacity-25 animate-spin-reverse"
        style={{
          background:
            'conic-gradient(from 180deg, transparent 0%, rgba(59,91,181,0.6) 16%, transparent 42%)',
        }}
        aria-hidden="true"
      />

      <div className="relative rounded-[2rem] border border-white/10 bg-[#0A1128]/80 backdrop-blur-xl p-5 sm:p-6 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#C9A227]" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-white/70">
              Vérification en direct
            </span>
          </div>
          <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/50 border border-white/10 rounded-full px-2.5 py-1">
            <WifiOff size={11} className="text-[#C9A227]" />
            hors-ligne
          </span>
        </div>

        {/* Document + scan */}
        <div className="qr-scan-wrapper relative rounded-2xl border border-white/10 bg-[#0D1630] p-4">
          <div className="qr-scan-line" />
          <div className="flex items-center gap-4">
            {/* Document */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-[#0A1128] border border-[#C9A227]/30 flex items-center justify-center">
                  <span className="text-[#C9A227] text-base font-extrabold">A</span>
                </div>
                <div className="min-w-0">
                  <div className="text-white text-sm font-semibold truncate">RAKOTOARISOA M.</div>
                  <div className="text-[10px] text-white/40 truncate">CIN n° 101 232 018 452 · MADA</div>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { k: 'Nom', v: 'RAKOTOARISOA', ok: false },
                  { k: 'Né·e le', v: '12/04/1994', ok: false },
                  { k: 'Statut', v: 'CIN verte · VALIDE', ok: true },
                ].map((row, idx) => (
                  <div
                    key={row.k}
                    className="flex items-center justify-between border-b border-white/[0.06] pb-1.5"
                    style={{ animation: `fade-up 0.5s ease ${idx * 0.18}s both` }}
                  >
                    <span className="text-[10px] uppercase tracking-wider text-white/35">{row.k}</span>
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-white/80">
                      {row.v}
                      {row.ok && <Check size={12} className="text-[#C9A227]" />}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* QR */}
            <div className="shrink-0 relative">
              <div
                className="absolute inset-0 rounded-2xl animate-pulse-ring"
                style={{ border: '1.5px solid rgba(201,162,39,0.5)' }}
                aria-hidden="true"
              />
              <div className="qr-scan-wrapper relative w-20 h-20 rounded-xl bg-white p-2">
                <div className="qr-scan-line" />
                <svg viewBox="0 0 24 24" className="w-full h-full text-[#0A1128]" aria-hidden="true">
                  <path fill="currentColor" d={QR_PATH} />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Footer stats */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
            <div
              className="text-2xl font-bold text-[#C9A227] tabular-nums"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              {score}%
            </div>
            <div className="text-[10px] uppercase tracking-wider text-white/40 mt-0.5">Fiabilité</div>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 flex flex-col justify-center">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white/80">
              <QrCode size={12} className="text-[#C9A227]" /> PRODIGY
            </div>
            <div className="text-[10px] uppercase tracking-wider text-white/40 mt-0.5">W3C vérifié</div>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 flex flex-col justify-center">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-white/80">
              <ShieldCheck size={12} className="text-[#C9A227]" /> Audité
            </div>
            <div className="text-[10px] uppercase tracking-wider text-white/40 mt-0.5">Trust Trail</div>
          </div>
        </div>
      </div>
    </div>
  );
}
