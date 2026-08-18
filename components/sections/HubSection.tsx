import { ScrollReveal } from '@/components/ui/ScrollReveal';
import Image from 'next/image';
import { Camera, FileText, QrCode, ShieldAlert, ShieldCheck, WifiOff, Zap, FileCheck2 } from 'lucide-react';

const nodes = [
  { id: 'capture', label: 'Capture Guidée', icon: <Camera size={20} className="text-[#0A1128]" />, pos: { left: '50%', top: '10%' }, lineTo: { x2: '50%', y2: '10%' } },
  { id: 'ocr', label: 'Extraction (OCR)', icon: <FileText size={20} className="text-[#0A1128]" />, pos: { left: '84.6%', top: '30%' }, lineTo: { x2: '84.6%', y2: '30%' } },
  { id: 'prodigy', label: 'Crypto & PRODIGY', icon: <QrCode size={20} className="text-[#0A1128]" />, pos: { left: '84.6%', top: '70%' }, lineTo: { x2: '84.6%', y2: '70%' } },
  { id: 'scoring', label: 'Risk Engine', icon: <ShieldAlert size={20} className="text-[#0A1128]" />, pos: { left: '50%', top: '90%' }, lineTo: { x2: '50%', y2: '90%' } },
  { id: 'offline', label: 'Offline-First', icon: <WifiOff size={20} className="text-[#0A1128]" />, pos: { left: '15.4%', top: '70%' }, lineTo: { x2: '15.4%', y2: '70%' } },
  { id: 'trail', label: 'Trust Trail (Audit)', icon: <FileCheck2 size={20} className="text-[#0A1128]" />, pos: { left: '15.4%', top: '30%' }, lineTo: { x2: '15.4%', y2: '30%' } },
];
const engineSteps = [
  { id: 'collect', icon: <Camera size={18} />, title: 'Collecter' },
  { id: 'analyse', icon: <FileText size={18} />, title: 'Analyser' },
  { id: 'decide', icon: <ShieldAlert size={18} />, title: 'Décider' },
  { id: 'certify', icon: <FileCheck2 size={18} />, title: 'Certifier' },
];

const engineSummary =
  'Les signaux sont collectés hors ligne, analysés puis croisés par le moteur, et chaque décision est scellée par une preuve cryptographique immuable dans le Trust Trail.';

const guarantees = [
  { id: 'offline', icon: <WifiOff size={16} />, label: '100% offline-first' },
  { id: 'instant', icon: <Zap size={16} />, label: 'Décision instantanée' },
  { id: 'crypto', icon: <QrCode size={16} />, label: 'Preuve cryptographique W3C' },
  { id: 'audit', icon: <FileCheck2 size={16} />, label: 'Trust Trail immuable' },
];

export function HubSection() {
  return (
    <section id="hub-overview" className="min-h-screen py-20 flex flex-col justify-center bg-[#FAFAF9] overflow-hidden relative">
      <style>{`
        @keyframes dataFlow {
          from { stroke-dashoffset: 24; }
          to { stroke-dashoffset: 0; }
        }
        .animate-data-flow {
          animation: dataFlow 1s linear infinite;
        }
      `}</style>

      {/* Texture stucco/plaster en fond */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply" 
           style={{ backgroundImage: 'url(/stucco-bg.png)', backgroundSize: '400px 400px', backgroundRepeat: 'repeat' }} 
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#F7F4EF]/60 via-transparent to-[#F7F4EF]/80 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
            L&apos;Écosystème
          </p>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#171717] mb-4 text-balance tracking-tight"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Le Moteur de Confiance
          </h2>
          <p className="text-[#5C5C5C] text-lg max-w-2xl mx-auto leading-relaxed">
            Antoka Trust OS unifie et orchestre toutes les vérifications nécessaires autour d&apos;un cœur unique, connecté à vos flux métiers.
          </p>
        </ScrollReveal>

        {/* Desktop Layout: Graph Left, Cards Right */}
        <div className="hidden md:flex flex-row items-center justify-center gap-8 lg:gap-10 w-full max-w-7xl mx-auto">
          {/* Radial Graph (Left) */}
          <ScrollReveal className="relative w-full max-w-[440px] aspect-square flex items-center justify-center flex-shrink-0 -translate-x-3 lg:-translate-x-10">
            {/* Concentric Circles Background */}
            <div className="absolute inset-[10%] rounded-full border border-gray-300/40" />
            <div className="absolute inset-[25%] rounded-full border border-gray-300/60" />
            <div className="absolute inset-[40%] rounded-full border border-gray-300/80" />

            {/* SVG Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {nodes.map((node) => (
                <g key={`line-${node.id}`}>
                  {/* Ligne statique de base */}
                  <line
                    x1="50%" y1="50%" x2={node.lineTo.x2} y2={node.lineTo.y2}
                    stroke="#C9A227" strokeOpacity="0.2" strokeWidth="1.5"
                  />
                  {/* Ligne pointillée animée (flux de données) vers le centre */}
                  <line
                    x1={node.lineTo.x2} y1={node.lineTo.y2} x2="50%" y2="50%"
                    stroke="#C9A227" strokeOpacity="0.8" strokeWidth="1.5"
                    strokeDasharray="4 8"
                    className="animate-data-flow"
                  />
                </g>
              ))}
            </svg>

            {/* Center Hub */}
            <div className="relative z-10 w-32 h-32 rounded-full bg-[#0A1128] shadow-2xl flex flex-col items-center justify-center p-4 shadow-[#0A1128]/20 ring-8 ring-white/60">
              <div className="absolute inset-0 rounded-full ring-2 ring-[#C9A227]/50 animate-pulse" style={{ animationDuration: '3s' }}></div>
              <Image src="/logo.png" alt="Antoka Shield" width={44} height={44} className="mb-2 relative z-10 rounded-full object-cover" />
              <span className="text-white text-[10px] font-bold tracking-wider text-center relative z-10" style={{ fontFamily: 'Outfit, sans-serif' }}>
                ANTOKA<br/>TRUST OS
              </span>
            </div>

            {/* Orbiting Nodes */}
            {nodes.map((node) => (
              <div
                key={node.id}
                className="absolute z-20 flex flex-col items-center justify-center gap-3 -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: node.pos.left, top: node.pos.top }}
              >
                <div className="w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-200/60 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:shadow-[0_8px_30px_rgba(201,162,39,0.2)] group-hover:border-[#C9A227]/40 relative">
                  <div className="absolute inset-0 rounded-full bg-[#C9A227]/5 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                  {node.icon}
                </div>
                <span className="text-[#5C5C5C] text-sm font-semibold whitespace-nowrap group-hover:text-[#171717] transition-colors bg-white/40 px-2 py-0.5 rounded-md backdrop-blur-sm">
                  {node.label}
                </span>
              </div>
            ))}
          </ScrollReveal>

          {/* Two Cards (Right) */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Card A: how the engine works */}
            <ScrollReveal delay={1}>
              <div className="relative bg-white/90 backdrop-blur-xl border border-black/5 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] h-full">
                <div className="flex items-center gap-3 mb-5">
                  {/* Indicateur point clignotant "Live Data" */}
                  <span className="relative flex h-3 w-3 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C9A227]"></span>
                  </span>
                  <h4 className="font-bold text-[#171717] text-lg leading-snug" style={{ fontFamily: 'Outfit, sans-serif' }}>Comment fonctionne le moteur ?</h4>
                </div>

                {/* Horizontal stepper */}
                <div className="relative">
                  <span className="absolute left-[20px] right-[20px] top-[20px] h-px bg-gradient-to-r from-[#C9A227]/50 via-[#C9A227]/30 to-[#C9A227]/50" aria-hidden="true"></span>
                  <div className="relative flex items-start justify-between">
                    {engineSteps.map((step) => (
                      <div key={step.id} className="flex flex-col items-center flex-1">
                        <span className="relative z-10 w-10 h-10 rounded-full bg-[#0A1128] border border-[#C9A227]/50 text-[#C9A227] flex items-center justify-center shadow-[0_4px_14px_rgba(10,17,40,0.35)]">
                          {step.icon}
                        </span>
                        <span className="mt-2 text-[11px] font-bold text-[#171717] tracking-wide text-center" style={{ fontFamily: 'Outfit, sans-serif' }}>
                          {step.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-5 text-[13px] text-[#5C5C5C] leading-relaxed">
                  {engineSummary}
                </p>
              </div>
            </ScrollReveal>

            {/* Card B: guarantees */}
            <ScrollReveal delay={2}>
              <div className="relative bg-white/90 backdrop-blur-xl border border-black/5 p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] h-full">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-8 h-8 shrink-0 rounded-xl bg-[#0A1128] border border-[#C9A227]/50 text-[#C9A227] flex items-center justify-center">
                    <ShieldCheck size={16} />
                  </span>
                  <h4 className="font-bold text-[#171717] text-lg leading-snug" style={{ fontFamily: 'Outfit, sans-serif' }}>Ce que le moteur garantit</h4>
                </div>

                <ul className="space-y-4">
                  {guarantees.map((g) => (
                    <li key={g.id} className="flex items-center gap-3">
                      <span className="w-8 h-8 shrink-0 rounded-full bg-[#0A1128] border border-[#C9A227]/50 text-[#C9A227] flex items-center justify-center">
                        {g.icon}
                      </span>
                      <span className="text-sm font-semibold text-[#171717]">
                        {g.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Mobile/Tablet Vertical List (hidden on md) */}
        <div className="md:hidden flex flex-col gap-6 max-w-sm mx-auto">
          {nodes.map((node) => (
            <ScrollReveal key={`mobile-${node.id}`} className="flex items-center gap-4 bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-sm border border-black/5">
              <div className="w-12 h-12 bg-[#F7F4EF] border border-black/5 rounded-full flex items-center justify-center shrink-0">
                {node.icon}
              </div>
              <div className="text-[#171717] font-semibold text-sm">
                {node.label}
              </div>
            </ScrollReveal>
          ))}
          <div className="mt-4 bg-white/80 backdrop-blur-sm border border-black/5 p-5 rounded-2xl text-center shadow-sm">
            <p className="text-xs text-[#5C5C5C] leading-relaxed">
              Les signaux sont collectés, analysés hors ligne puis croisés par le moteur pour émettre une décision, avec une preuve cryptographique conservée dans le Trust Trail.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
