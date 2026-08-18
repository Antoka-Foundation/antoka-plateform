'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  FingerprintPattern,
  ShieldCheck,
  PenTool,
  Lock,
  ScrollText,
  Link2,
  ArrowUpRight,
} from 'lucide-react';
import { complianceContent } from '@/models/content/compliance';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const ICONS: Record<string, typeof FingerprintPattern> = {
  authentication: FingerprintPattern,
  integrity: ShieldCheck,
  'non-repudiation': PenTool,
  privacy: Lock,
  traceability: ScrollText,
  interoperability: Link2,
};

type Point = { x: number; y: number };

const POSITIONS: Record<string, Point> = {
  authentication: { x: 50, y: 12 },
  integrity: { x: 86, y: 34 },
  'non-repudiation': { x: 86, y: 66 },
  privacy: { x: 50, y: 88 },
  traceability: { x: 14, y: 66 },
  interoperability: { x: 14, y: 34 },
};

const RING_ORDER = [
  'authentication',
  'integrity',
  'non-repudiation',
  'privacy',
  'traceability',
  'interoperability',
];

const CENTER: Point = { x: 50, y: 50 };

const SPOKE_LINES = RING_ORDER.map((id) => ({
  id: `spoke-${id}`,
  from: CENTER,
  to: POSITIONS[id],
  nodes: [id],
}));

const RING_LINES = RING_ORDER.map((id, i) => {
  const next = RING_ORDER[(i + 1) % RING_ORDER.length];
  return {
    id: `ring-${id}`,
    from: POSITIONS[id],
    to: POSITIONS[next],
    nodes: [id, next],
  };
});

const ALL_LINES = [...SPOKE_LINES, ...RING_LINES];

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 53) % 100,
  top: (i * 37) % 100,
  size: 2 + (i % 3),
  delay: (i % 9) * 0.8,
  duration: 6 + (i % 5) * 2,
  base: 0.15 + (i % 4) * 0.12,
}));

interface NodeCardProps {
  badge: (typeof complianceContent.badges)[number];
  index: number;
  position: Point;
  active: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function NodeCard({ badge, index, position, active, onHover, onLeave }: NodeCardProps) {
  const Icon = ICONS[badge.id];
  return (
    <div
      className="absolute w-[150px] md:w-[170px] -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div
        className={`animate-float-slow relative rounded-2xl border bg-[#0A1128]/90 backdrop-blur-md p-3 text-center transition-all duration-300 overflow-hidden ${
          active
            ? 'border-[#C9A227]/60 -translate-y-1.5 scale-[1.04]'
            : 'border-[#C9A227]/25'
        }`}
        style={{
          animationDelay: `${index * 0.9}s`,
          boxShadow: active
            ? '0 10px 0 -4px rgba(201,162,39,0.35), 0 18px 40px rgba(0,0,0,0.55), 0 0 40px rgba(201,162,39,0.2)'
            : '0 8px 0 -4px rgba(201,162,39,0.16), 0 14px 30px rgba(0,0,0,0.45)',
        }}
      >
        {/* top light edge */}
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C9A227]/50 to-transparent"
          aria-hidden="true"
        />
        {/* bottom thickness edge */}
        <div
          className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#C9A227]/45 to-transparent"
          aria-hidden="true"
        />
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[9px] font-bold tracking-[0.2em] text-[#C9A227]/60">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="relative flex h-1.5 w-1.5">
            <span
              className={`absolute inline-flex h-full w-full rounded-full bg-[#C9A227] opacity-75 ${
                active ? 'animate-ping' : ''
              }`}
            />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C9A227]/70" />
          </span>
        </div>
        <div className="relative mx-auto mb-2 w-10 h-10">
          <div
            className={`absolute inset-0 rotate-45 rounded-lg border transition-colors duration-300 ${
              active ? 'border-[#C9A227] bg-[#C9A227]/15' : 'border-[#C9A227]/30 bg-[#C9A227]/5'
            }`}
            style={{ boxShadow: active ? '0 6px 0 -2px rgba(201,162,39,0.4)' : '0 5px 0 -2px rgba(201,162,39,0.2)' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Icon
              size={18}
              className={`transition-colors duration-300 ${active ? 'text-[#E6CE77]' : 'text-[#C9A227]'}`}
            />
          </div>
        </div>
        <h3 className="text-xs sm:text-sm font-bold text-white mb-0.5 leading-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
          {badge.title}
        </h3>
        <p className="text-[10px] leading-relaxed text-white/40 line-clamp-2">{badge.subtitle}</p>
      </div>
    </div>
  );
}

export function ComplianceSection() {
  const { sectionLabel, title, subtitle, cta, badges } = complianceContent;
  const [activeId, setActiveId] = useState<string | null>(null);

  const titleParts = title.split('invisible');
  const words = titleParts[1] ? titleParts[1].split(' ') : [];

  return (
    <section id="conformite" className="relative min-h-screen py-14 flex flex-col justify-center bg-[#070D1F] overflow-hidden">
      {/* ── Animated background ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Aurora blobs */}
        <div className="absolute top-[-20%] left-[-10%] w-[45rem] h-[45rem] rounded-full bg-[#C9A227]/[0.07] blur-[120px] animate-aurora-spin" />
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: 'radial-gradient(rgba(201,162,39,0.10) 1px, transparent 1px)',
            backgroundSize: '34px 34px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent)',
          }}
        />
        {/* Floating particles */}
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#C9A227]"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              animation: `twinkle ${p.duration}s ease-in-out ${p.delay}s infinite`,
              ['--p-base' as string]: p.base,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header ── */}
        <ScrollReveal className="text-center mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C9A227]" />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227]">
              {sectionLabel}
            </p>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C9A227]" />
          </div>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 text-balance"
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            {titleParts[0]}
            <span className="gold-shimmer-text">invisible</span>
            {words.length > 0 && ` ${words.slice(0, -1).join(' ')} `}
            {words.length > 0 && <span className="text-[#C9A227]">{words[words.length - 1]}</span>}
          </h2>
          <p className="text-white/50 text-base max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        </ScrollReveal>

        {/* ── Trust constellation (desktop) ── */}
        <ScrollReveal className="relative hidden md:block max-w-3xl mx-auto aspect-[10/8] mb-8">
          {/* Rotating dashed orbit behind */}
          <div
            className="absolute left-1/2 top-1/2 w-[86%] h-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#C9A227]/15 animate-spin-slow"
            aria-hidden="true"
          />
          <div
            className="absolute left-1/2 top-1/2 w-[62%] h-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C9A227]/10 animate-spin-reverse"
            aria-hidden="true"
          />

          {/* Connection lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {ALL_LINES.map((line) => {
              const lit = activeId !== null && line.nodes.includes(activeId);
              const dimmed = activeId !== null && !lit;
              return (
                <g key={line.id}>
                  <line
                    x1={line.from.x}
                    y1={line.from.y}
                    x2={line.to.x}
                    y2={line.to.y}
                    stroke="#C9A227"
                    strokeOpacity={dimmed ? 0.05 : lit ? 0.35 : 0.14}
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    className="transition-opacity duration-300"
                  />
                  <line
                    x1={line.from.x}
                    y1={line.from.y}
                    x2={line.to.x}
                    y2={line.to.y}
                    stroke="#C9A227"
                    strokeOpacity={dimmed ? 0.04 : lit ? 0.95 : 0.5}
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    className={lit ? 'line-flow' : 'line-flow-reverse'}
                  />
                </g>
              );
            })}
          </svg>

          {/* Central core */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            onMouseEnter={() => setActiveId(null)}
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border border-[#C9A227]/40 animate-pulse-ring" />
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border border-[#C9A227]/25 animate-pulse-ring"
              style={{ animationDelay: '1.6s' }}
            />
            <div
              className="relative w-20 h-20 rounded-full border border-[#C9A227]/40 flex flex-col items-center justify-center transition-transform duration-500 hover:scale-110 cursor-pointer"
              style={{
                background:
                  'radial-gradient(circle at 35% 30%, rgba(201,162,39,0.45) 0%, rgba(201,162,39,0.18) 28%, rgba(10,17,40,0.95) 55%, #0A1128 78%, rgba(201,162,39,0.25) 100%)',
                boxShadow:
                  '0 22px 44px rgba(0,0,0,0.55), 0 0 50px rgba(201,162,39,0.3), inset 0 -10px 18px rgba(0,0,0,0.45), inset 0 5px 10px rgba(201,162,39,0.18)',
              }}
            >
              <div className="absolute inset-1.5 rounded-full border border-dashed border-[#C9A227]/30 animate-spin-slow" />
              <Image src="/logo.png" alt="Antoka Shield" width={26} height={26} className="relative z-10" />
              <span
                className="relative z-10 text-[8px] font-bold tracking-[0.15em] text-[#E6CE77] mt-0.5"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                TRUST CORE
              </span>
            </div>
          </div>

          {/* Orbiting nodes */}
          {badges.map((badge, i) => (
            <NodeCard
              key={badge.id}
              badge={badge}
              index={i}
              position={POSITIONS[badge.id]}
              active={activeId === badge.id}
              onHover={() => setActiveId(badge.id)}
              onLeave={() => setActiveId(null)}
            />
          ))}
        </ScrollReveal>

        {/* ── Trust cards (mobile) ── */}
        <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {badges.map((badge, i) => {
            const Icon = ICONS[badge.id];
            return (
              <ScrollReveal key={badge.id} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <div className="group rounded-2xl border border-[#C9A227]/15 bg-[#0A1128]/90 p-5 transition-all duration-300 hover:border-[#C9A227]/50 hover:shadow-[0_0_30px_rgba(201,162,39,0.2)]">
                  <div className="relative w-12 h-12 mb-4">
                    <div className="absolute inset-0 rotate-45 rounded-lg border border-[#C9A227]/30 bg-[#C9A227]/5 transition-colors duration-300 group-hover:border-[#C9A227] group-hover:bg-[#C9A227]/15" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon size={20} className="text-[#C9A227] transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-1">{badge.title}</h3>
                  <p className="text-white/40 text-xs leading-relaxed">{badge.subtitle}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* ── CTA ── */}
        <ScrollReveal className="text-center">
          <Link
            href={cta.href}
            className="group inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm border border-[#C9A227]/40 text-[#C9A227] hover:bg-[#C9A227]/10 transition-all duration-200 hover:shadow-[0_0_30px_rgba(201,162,39,0.25)]"
          >
            {cta.label}
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
