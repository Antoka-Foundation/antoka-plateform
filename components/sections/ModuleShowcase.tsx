'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatedModuleMockup } from '@/components/sections/ModuleMockups';
import type { Module } from '@/models/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ModuleShowcaseProps {
  modules: Module[];
}

export function ModuleShowcase({ modules }: ModuleShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const mod = modules[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + modules.length) % modules.length);
  const next = () => setActiveIdx((i) => (i + 1) % modules.length);

  return (
    <div className="relative">
      {/* Ambient glow behind the panel */}
      <div
        className="absolute -inset-10 rounded-[4rem] pointer-events-none"
        style={{ background: 'radial-gradient(closest-side, rgba(201,162,39,0.08), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0A1128]/70 backdrop-blur-sm shadow-2xl">
        {/* Top gold hairline */}
        <div
          className="h-px bg-gradient-to-r from-transparent via-[#C9A227]/60 to-transparent"
          aria-hidden="true"
        />

        <div key={mod.id} className="animate-fade-up grid grid-cols-1 lg:grid-cols-2">
          {/* Text */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span
                  className="gold-gradient text-5xl font-extrabold leading-none select-none"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                  aria-hidden="true"
                >
                  {mod.number}
                </span>
                <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C9A227] border border-[#C9A227]/30 px-3 py-1 rounded-full">
                  {mod.category}
                </span>
              </div>
              <h3
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-5 text-balance"
                style={{ fontFamily: 'Outfit, sans-serif' }}
              >
                {mod.title}
              </h3>
              <p className="text-white/55 text-sm sm:text-base lg:text-lg leading-relaxed">
                {mod.description}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
              <Link
                href={mod.ctaHref}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#C9A227] hover:text-[#D8B94C] transition-colors"
              >
                {mod.ctaLabel}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Module précédent"
                  className="w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-[#C9A227]/50 hover:bg-[#C9A227]/10 transition-all flex items-center justify-center"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Module suivant"
                  className="w-10 h-10 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-[#C9A227]/50 hover:bg-[#C9A227]/10 transition-all flex items-center justify-center"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Mockup */}
          <div className="relative flex items-center justify-center p-7 sm:p-10 lg:p-12 lg:border-l border-white/[0.06] bg-white/[0.015]">
            <div
              className="absolute inset-8 rounded-3xl bg-[#C9A227]/[0.06] blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <AnimatedModuleMockup type={mod.mockupType} />
          </div>
        </div>

        {/* Progress / navigation rail */}
        <div className="border-t border-white/[0.06] px-6 sm:px-10 py-4 flex items-center gap-2.5">
          {modules.map((m, i) => {
            const isActive = i === activeIdx;
            const isDone = i < activeIdx;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                title={`Module ${m.number} — ${m.category}`}
                aria-label={`Module ${m.number} : ${m.category}`}
                aria-current={isActive}
                className={`flex-1 rounded-full transition-all duration-500 ${
                  isActive
                    ? 'h-2 bg-[#C9A227] shadow-[0_0_12px_rgba(201,162,39,0.5)]'
                    : isDone
                      ? 'h-2 bg-[#C9A227]/30 hover:bg-[#C9A227]/50'
                      : 'h-2 bg-white/10 hover:bg-white/20'
                }`}
              />
            );
          })}
          <span className="ml-3 shrink-0 font-mono text-[11px] tabular-nums text-white/40">
            {`0${activeIdx + 1}/06`}
          </span>
        </div>
      </div>
    </div>
  );
}
