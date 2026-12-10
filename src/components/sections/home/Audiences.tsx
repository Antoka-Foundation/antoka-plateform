"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { RichTitle } from "@/components/ui/RichTitle";
import { audiences } from "@/content/fr/home";
import { cn } from "@/lib/utils";

export function Audiences() {
  const [active, setActive] = React.useState(0);
  const tabs = audiences.tabs;
  const tabRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const current = tabs[active];

  return (
    <Section tone="night">
      <div className="ant-reveal max-w-[64ch]">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist-500">
          {audiences.eyebrow}
        </p>
        <RichTitle
          as="h2"
          text={audiences.title}
          className="mt-5 text-[length:var(--text-display-md)] font-medium font-display leading-[1.1] text-mist-100"
        />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
        <div
          role="tablist"
          aria-label="Publics"
          aria-orientation="vertical"
          className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible"
        >
          {tabs.map((tab, i) => (
            <button
              key={tab.label}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`audience-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`audience-panel-${i}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "whitespace-nowrap rounded-[var(--radius-sm)] px-4 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400",
                active === i
                  ? "bg-navy-800 text-gold-400"
                  : "text-mist-400 hover:text-mist-200",
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="min-h-[210px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              role="tabpanel"
              id={`audience-panel-${active}`}
              aria-labelledby={`audience-tab-${active}`}
              tabIndex={0}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.65, 0, 0.35, 1] }}
              className="rounded-[var(--radius-lg)] border border-navy-700 bg-navy-850 p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
            >
              <p className="text-lg leading-relaxed text-mist-100">
                {current.text}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <span className="rounded-full border border-gold-500/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-gold-400">
                  {current.product}
                </span>
                <Link
                  href={current.cta.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-400 hover:text-gold-300"
                >
                  {current.cta.label}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
