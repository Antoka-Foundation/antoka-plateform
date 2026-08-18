'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';
import type { Module } from '@/models/types';

const styles = `
@keyframes antoka-scan {
  0%, 100% { top: 16%; }
  50% { top: 76%; }
}
@keyframes antoka-slide {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
@keyframes antoka-grow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
@keyframes antoka-line {
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
}
@keyframes antoka-gauge {
  from { stroke-dashoffset: 326.7; }
  to { stroke-dashoffset: 22.9; }
}
@keyframes antoka-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}
`;

export function useInView<T extends HTMLElement>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCountUp(target: number, active: boolean, duration = 1300) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, duration]);
  return value;
}

function Widget({
  label,
  status,
  children,
}: {
  label: string;
  status: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full max-w-md mx-auto aspect-[4/3] rounded-2xl bg-[#0A1128] border border-white/10 overflow-hidden flex flex-col shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]">
      <style>{styles}</style>
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] shrink-0">
        <span className="text-[10px] uppercase tracking-[0.18em] text-white/50 font-semibold">
          {label}
        </span>
        {status}
      </div>
      <div className="flex-1 min-h-0">{children}</div>
    </div>
  );
}

function Status({
  tone,
  children,
}: {
  tone: 'green' | 'gold' | 'red';
  children: React.ReactNode;
}) {
  const tones = {
    green: 'text-emerald-400 border-emerald-400/25 bg-emerald-400/[0.06]',
    gold: 'text-[#C9A227] border-[#C9A227]/25 bg-[#C9A227]/[0.06]',
    red: 'text-red-400 border-red-400/25 bg-red-400/[0.06]',
  };
  return (
    <span
      className={`flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${tones[tone]}`}
    >
      <span className="w-1 h-1 rounded-full bg-current animate-[antoka-pulse_2s_ease-in-out_infinite]" />
      {children}
    </span>
  );
}

function CaptureMockup({ active }: { active: boolean }) {
  return (
    <Widget label="Module Capture" status={<Status tone="green">En direct</Status>}>
      <div className="h-full flex flex-col gap-3 p-4">
        <div className="flex-1 relative rounded-lg bg-[#0A1128] border border-white/10 overflow-hidden">
          <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 aspect-[1.55/1] rounded-lg bg-[#0A1128] border border-white/15 overflow-hidden">
            {[
              'top-2 left-2 border-t border-l rounded-tl',
              'top-2 right-2 border-t border-r rounded-tr',
              'bottom-2 left-2 border-b border-l rounded-bl',
              'bottom-2 right-2 border-b border-r rounded-br',
            ].map((c) => (
              <span key={c} className={`absolute w-5 h-5 border-[#C9A227]/70 ${c}`} />
            ))}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[34%] aspect-square">
              <Image
                src="/portrait.jpg"
                alt="Portrait du titulaire"
                width={128}
                height={128}
                className="w-full h-full object-cover rounded-full border-2 border-[#C9A227]/60 shadow-[0_0_18px_rgba(201,162,39,0.35)]"
              />
            </div>
            <div
              className={`absolute left-0 right-0 top-[16%] h-px bg-[#C9A227] shadow-[0_0_8px_1px_rgba(201,162,39,0.4)] ${
                active ? 'animate-[antoka-scan_3.2s_ease-in-out_infinite]' : ''
              }`}
            />
          </div>
        </div>
        <div className="flex items-center justify-between px-1">
          <div className="flex gap-4 text-[9px] uppercase tracking-wider text-white/45 font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-emerald-400" />
              Netteté OK
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-emerald-400" />
              Cadrage OK
            </span>
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#C9A227]">
            Envoyer →
          </span>
        </div>
      </div>
    </Widget>
  );
}

const ocrRows = [
  { label: 'Nom complet', value: 'RABE Jean-Claude', conf: 99 },
  { label: 'Né(e) le', value: '15/03/1990', conf: 98 },
  { label: 'N° CIN', value: '104-225-30', conf: 97 },
  { label: 'Commune', value: 'Antananarivo', conf: 95 },
];

function OcrMockup({ active }: { active: boolean }) {
  return (
    <Widget label="Module Extraction" status={<Status tone="gold">{ocrRows.length} champs extraits</Status>}>
      <div className="h-full flex gap-5 p-5">
        <div className="w-24 shrink-0 aspect-[3/4] rounded-lg bg-[#0A1128] border border-white/15 p-3 hidden sm:block">
          <div className="w-full aspect-square rounded-md bg-[#0A1128] flex items-center justify-center mb-2.5">
            <div className="w-8 h-8 rounded-full bg-white/10" />
          </div>
          <div className="h-1 w-4/5 bg-white/15 rounded-full mb-1.5" />
          <div className="h-1 w-3/5 bg-white/15 rounded-full mb-1.5" />
          <div className="h-1 w-2/3 bg-white/[0.08] rounded-full" />
        </div>
        <div className="flex-1 flex flex-col justify-center">
          {ocrRows.map((r, i) => (
            <div
              key={r.label}
              className={`flex items-center justify-between py-2 border-b border-white/[0.06] ${
                active ? 'animate-[antoka-slide_0.45s_ease-out_both]' : ''
              }`}
              style={{ animationDelay: active ? `${0.05 + i * 0.08}s` : undefined }}
            >
              <div>
                <p className="text-[9px] uppercase tracking-wider text-white/40">{r.label}</p>
                <p className="text-xs font-semibold text-white">{r.value}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full origin-left bg-[#C9A227] ${
                      active ? 'animate-[antoka-grow_0.8s_ease-out_both]' : ''
                    }`}
                    style={{ width: `${r.conf}%`, animationDelay: active ? `${0.2 + i * 0.08}s` : undefined }}
                  />
                </div>
                <span className="text-[10px] tabular-nums text-white/60">{r.conf}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Widget>
  );
}

function QrGrid() {
  const cells = [
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 1, 0, 1, 1, 0, 0, 1,
    1, 1, 1, 1, 0, 1, 1, 1, 1,
    0, 1, 0, 1, 1, 0, 1, 0, 0,
    1, 0, 1, 0, 1, 0, 1, 0, 1,
    0, 1, 0, 0, 0, 1, 0, 1, 1,
    1, 1, 1, 1, 1, 0, 1, 0, 1,
    0, 0, 0, 1, 1, 1, 0, 1, 1,
    1, 0, 1, 0, 1, 0, 1, 0, 1,
  ];
  return (
    <div className="grid grid-cols-9 gap-[2px] w-full h-full">
      {cells.map((on, i) => (
        <span key={i} className={`rounded-[1px] ${on ? 'bg-white' : 'bg-transparent'}`} />
      ))}
    </div>
  );
}

function QrMockup({ active }: { active: boolean }) {
  const details = [
    { label: 'Signature', value: 'Valide', ok: true },
    { label: 'Autorité', value: 'PRODIGY' },
    { label: 'Support', value: 'CIN biométrique' },
  ];
  return (
    <Widget label="Vérification PRODIGY" status={<Status tone="green">Validé W3C</Status>}>
      <div className="h-full flex items-center gap-6 p-6">
        <div
          className={`w-32 shrink-0 aspect-[3/4] rounded-xl bg-[#0A1128] border border-white/15 p-4 flex flex-col justify-between relative transition-transform duration-500 ${
            active ? 'animate-[antoka-slide_0.5s_ease-out_both]' : ''
          }`}
        >
          <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-emerald-400/15 border border-emerald-400/40 flex items-center justify-center">
            <Check className="w-2.5 h-2.5 text-emerald-400" />
          </span>
          <div className="w-14 aspect-square rounded-md bg-white p-1.5 mt-3">
            <QrGrid />
          </div>
          <div>
            <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#C9A227]">PRODIGY</p>
            <p className="text-[10px] text-white/60 font-medium mt-0.5">RABE J-C · 1990</p>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-3">
          {details.map((d, i) => (
            <div
              key={d.label}
              className={`flex items-center justify-between pb-2 border-b border-white/[0.06] ${
                active ? 'animate-[antoka-slide_0.45s_ease-out_both]' : ''
              }`}
              style={{ animationDelay: active ? `${0.12 + i * 0.1}s` : undefined }}
            >
              <span className="text-[9px] uppercase tracking-wider text-white/40">{d.label}</span>
              <span className={`text-[11px] font-semibold tabular-nums ${d.ok ? 'text-emerald-400' : 'text-white'}`}>
                {d.value}
              </span>
            </div>
          ))}
          <p className="text-[9px] text-white/40 font-medium leading-relaxed">
            Vérification cryptographique effectuée en local — aucune donnée exposée.
          </p>
        </div>
      </div>
    </Widget>
  );
}

const scoreBars = [
  { label: 'Identité vérifiée', value: 100 },
  { label: 'Cohérence faciale', value: 88 },
  { label: 'Analyse documentaire', value: 95 },
];

function ScoringMockup({ active }: { active: boolean }) {
  const score = useCountUp(93, active);
  return (
    <Widget label="Risk Engine" status={<Status tone="gold">Auto-décision</Status>}>
      <div className="h-full flex items-center gap-6 p-6">
        <div className="relative w-32 h-32 shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <defs>
              <linearGradient id="antoka-gold-gauge" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D8B94C" />
                <stop offset="60%" stopColor="#C9A227" />
                <stop offset="100%" stopColor="#B8960F" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="url(#antoka-gold-gauge)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="326.7 326.7"
              strokeDashoffset="326.7"
              className={active ? 'animate-[antoka-gauge_1.6s_cubic-bezier(0.4,0,0.2,1)_0.15s_forwards]' : ''}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold text-white leading-none tabular-nums" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {score}
            </span>
            <span className="text-[8px] uppercase tracking-[0.18em] text-white/40 font-bold mt-1">
              fiabilité
            </span>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-4">
          {scoreBars.map((b, i) => (
            <div key={b.label}>
              <div className="flex justify-between text-[9px] font-semibold uppercase tracking-wider text-white/50 mb-1.5">
                <span>{b.label}</span>
                <span className="tabular-nums text-[#C9A227]">{b.value}%</span>
              </div>
              <div className="h-1 bg-white/[0.07] rounded-full overflow-hidden">
                <div
                  className={`h-full origin-left bg-[#C9A227] ${
                    active ? 'animate-[antoka-grow_0.9s_ease-out_both]' : ''
                  }`}
                  style={{ width: `${b.value}%`, animationDelay: active ? `${0.25 + i * 0.1}s` : undefined }}
                />
              </div>
            </div>
          ))}
          <p className="text-[9px] text-white/40 font-medium">Règle : acceptation automatique ≥ 85</p>
        </div>
      </div>
    </Widget>
  );
}

const syncQueue = [
  { id: 'CIN 104-225-30', time: '10:42', state: 'done' as const },
  { id: 'Acte naissance 2281', time: '10:38', state: 'done' as const },
  { id: 'Attestation 97', time: '10:31', state: 'queue' as const },
];

function OfflineMockup({ active }: { active: boolean }) {
  return (
    <Widget label="Synchronisation" status={<Status tone="red">Hors ligne</Status>}>
      <div className="h-full flex flex-col p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[9px] uppercase tracking-wider text-white/40 font-semibold">File locale</span>
          <span className="text-[9px] tabular-nums text-white/40">47 éléments</span>
        </div>
        <div className="flex-1 flex flex-col justify-center">
          {syncQueue.map((q, i) => (
            <div
              key={q.id}
              className={`flex items-center justify-between py-2.5 border-b border-white/[0.06] ${
                active ? 'animate-[antoka-slide_0.45s_ease-out_both]' : ''
              }`}
              style={{ animationDelay: active ? `${0.05 + i * 0.09}s` : undefined }}
            >
              <div className="flex items-center gap-3">
                <span className={`w-1.5 h-1.5 rounded-full ${q.state === 'done' ? 'bg-emerald-400' : 'bg-[#C9A227]'}`} />
                <p className="text-[11px] font-semibold text-white">{q.id}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[9px] tabular-nums text-white/40">{q.time}</span>
                <span className={`text-[9px] font-bold uppercase tracking-wider ${q.state === 'done' ? 'text-emerald-400' : 'text-[#C9A227]'}`}>
                  {q.state === 'done' ? 'Stocké' : 'En file'}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-3 flex items-center justify-between">
          <span className="text-[9px] text-white/40 font-medium">Reconnexion automatique dans 04:32</span>
          <span className="text-[9px] tabular-nums text-white/40">1,2 Mo en attente</span>
        </div>
      </div>
    </Widget>
  );
}

const trailEvents = [
  { label: 'Vérification CIN', detail: 'Décision validée · RABE J-C', time: '10:42:01' },
  { label: 'Signature Trust Trail', detail: 'Événement horodaté & signé', time: '10:42:04' },
  { label: 'Score de risque', detail: '0,02 — niveau faible', time: '10:42:06' },
];

function EcosystemMockup({ active }: { active: boolean }) {
  return (
    <Widget label="Trust Trail" status={<Status tone="green">Audit AML/CFT</Status>}>
      <div className="h-full p-5">
        <div className="relative h-full">
          <div className="absolute left-[5px] top-1 bottom-1 w-px bg-white/[0.08]">
            <div
              className={`h-full w-full origin-top bg-[#C9A227]/50 ${
                active ? 'animate-[antoka-line_1s_ease-out_forwards]' : ''
              }`}
            />
          </div>
          <div className="flex flex-col h-full justify-center gap-4">
            {trailEvents.map((e, i) => (
              <div
                key={e.label}
                className={`relative pl-6 ${active ? 'animate-[antoka-slide_0.45s_ease-out_both]' : ''}`}
                style={{ animationDelay: active ? `${0.1 + i * 0.15}s` : undefined }}
              >
                <span
                  className={`absolute left-[2px] top-1 w-1.5 h-1.5 rounded-full bg-[#C9A227] shadow-[0_0_6px_1px_rgba(201,162,39,0.4)] ${
                    active ? 'animate-[antoka-pulse_2s_ease-in-out_infinite]' : ''
                  }`}
                />
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[11px] font-semibold text-white">{e.label}</p>
                  <p className="text-[9px] tabular-nums text-white/40">{e.time}</p>
                </div>
                <p className="text-[9px] text-white/45 mt-0.5">{e.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Widget>
  );
}

const mockupMap: Record<Module['mockupType'], (active: boolean) => React.ReactNode> = {
  capture: (active) => <CaptureMockup active={active} />,
  terminal: (active) => <OcrMockup active={active} />,
  qr: (active) => <QrMockup active={active} />,
  scoring: (active) => <ScoringMockup active={active} />,
  offline: (active) => <OfflineMockup active={active} />,
  ecosystem: (active) => <EcosystemMockup active={active} />,
};

export function AnimatedModuleMockup({ type }: { type: Module['mockupType'] }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  return <div ref={ref}>{mockupMap[type](inView)}</div>;
}
