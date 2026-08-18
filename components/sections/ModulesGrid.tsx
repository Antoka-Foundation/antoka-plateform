'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { modulesContent } from '@/models/content/modules';
import { AnimatedModuleMockup, useInView } from '@/components/sections/ModuleMockups';
import type { Module } from '@/models/types';

const sectionStyles = `
@keyframes antoka-pad {
  from { width: 0; }
  to { width: 100%; }
}
@keyframes antoka-fade {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: none; }
}
`;

function ModulePanel({ mod }: { mod: Module }) {
  return (
    <div
      key={mod.id}
      role="tabpanel"
      className="grid md:grid-cols-2 overflow-hidden rounded-3xl border border-white/10 bg-[#0A0E1A] animate-[antoka-fade_0.5s_ease-out_both]"
    >
      {/* Text */}
      <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:p-12">
        <div className="flex items-center gap-3 mb-5">
          <span
            className="text-5xl font-extrabold leading-none text-white/[0.08] select-none"
            style={{ fontFamily: 'Outfit, sans-serif' }}
            aria-hidden="true"
          >
            {mod.number}
          </span>
          <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C9A227] border border-[#C9A227]/30 px-2.5 py-1 rounded-full">
            {mod.category}
          </span>
        </div>
        <h3
          className="text-2xl sm:text-3xl font-bold text-white mb-4"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          {mod.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-white/55 mb-8">
          {mod.description}
        </p>
        <Link
          href={mod.ctaHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C9A227] hover:text-[#D8B94C] transition-colors w-fit"
        >
          {mod.ctaLabel} →
        </Link>
      </div>

      {/* Mockup */}
      <div className="relative flex items-center justify-center p-7 sm:p-10 md:border-l md:border-white/[0.06] bg-white/[0.015]">
        <AnimatedModuleMockup type={mod.mockupType} />
      </div>
    </div>
  );
}

export function ModulesGrid() {
  const { sectionLabel, title, modules } = modulesContent;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const lastAdvance = useRef(0);
  const { ref: sectionRef, inView: sectionInView } = useInView<HTMLElement>(0.15);
  const mod = modules[current];

  const select = (i: number) => {
    setCurrent(i);
  };

  const advance = () => {
    if (paused || !sectionInView) return;
    const now = Date.now();
    if (now - lastAdvance.current < 600) return;
    lastAdvance.current = now;
    setCurrent((c) => (c + 1) % modules.length);
  };

  return (
    <section
      id="modules"
      aria-label="Modules fonctionnels Antoka Verify"
      ref={sectionRef}
      className="bg-[#0A1128] min-h-screen flex flex-col overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <style>{sectionStyles}</style>

      {/* Section header */}
      <div className="pt-14 pb-8 px-4 text-center shrink-0">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#C9A227] mb-3">
          {sectionLabel}
        </p>
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-balance"
          style={{ fontFamily: 'Outfit, sans-serif' }}
        >
          {title}
        </h2>
        <p className="mt-4 text-sm text-white/40">
          Sélectionnez un module — ou laissez le guide défiler. Survolez pour mettre
          en pause.
        </p>
      </div>

      <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 flex items-center">
        <div className="grid lg:grid-cols-[320px_1fr] lg:gap-12 w-full">
          {/* Sidebar */}
          <div className="lg:sticky lg:top-24 self-start mb-8 lg:mb-0">
            {/* Mobile chips */}
            <div
              role="tablist"
              aria-label="Modules"
              className="lg:hidden flex gap-2 overflow-x-auto pb-3 -mx-4 px-4"
            >
              {modules.map((m, i) => {
                const isActive = i === current;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => select(i)}
                    className={`shrink-0 flex flex-col items-center gap-1.5 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'border-[#C9A227]/60 bg-[#C9A227]/10 text-[#C9A227]'
                        : 'border-white/10 text-white/50 hover:text-white/80'
                    }`}
                  >
                    <span>
                      {m.number} {m.category.split(' ')[0]}
                    </span>
                    <span className="block h-0.5 w-10 rounded-full overflow-hidden bg-white/[0.06]">
                      {isActive && sectionInView && (
                        <span
                          key={`m-${current}-${paused}`}
                          className="block h-full bg-[#C9A227] animate-[antoka-pad_7s_linear_forwards]"
                          onAnimationEnd={advance}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop list */}
            <nav role="tablist" aria-label="Modules" className="hidden lg:block">
              {modules.map((m, i) => {
                const isActive = i === current;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => select(i)}
                    className={`group w-full text-left py-4 border-b border-white/[0.07] transition-colors ${
                      isActive ? '' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`text-[11px] font-bold tabular-nums transition-colors ${
                          isActive ? 'text-[#C9A227]' : 'text-white/25'
                        }`}
                      >
                        {m.number}
                      </span>
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          isActive
                            ? 'text-white'
                            : 'text-white/50 group-hover:text-white/80'
                        }`}
                      >
                        {m.title}
                      </span>
                    </div>
                    <span className="mt-1 block text-[10px] uppercase tracking-wider text-white/35">
                      {m.category}
                    </span>
                    <div className="mt-2.5 h-px bg-white/[0.06] overflow-hidden rounded-full">
                      {isActive && sectionInView && (
                        <div
                          key={`d-${current}-${paused}`}
                          className="h-full bg-[#C9A227] animate-[antoka-pad_7s_linear_forwards]"
                          onAnimationEnd={advance}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Showcase panel */}
          <ModulePanel mod={mod} />
        </div>
      </div>
    </section>
  );
}
