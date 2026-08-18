import { ShieldCheck } from 'lucide-react';

export function TrustSeal() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 rounded-full blur-3xl opacity-60"
        style={{ background: 'radial-gradient(closest-side, rgba(201,162,39,0.16), transparent 72%)' }}
        aria-hidden="true"
      />

      <div className="relative aspect-square flex items-center justify-center">
        {/* Rotating dashed orbit */}
        <div className="absolute inset-0 animate-spin-slow" aria-hidden="true">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#C9A227]/40" />
        </div>

        {/* Counter-rotating orbit with satellite */}
        <div className="absolute inset-[7%] animate-spin-reverse" aria-hidden="true">
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#C9A227] shadow-[0_0_12px_rgba(201,162,39,0.7)]" />
        </div>

        <div className="absolute inset-[14%] rounded-full border border-white/[0.08]" aria-hidden="true" />

        {/* Emerald secondary ring */}
        <div className="absolute inset-[14%] rounded-full border border-[#C9A227]/10" aria-hidden="true" />

        {/* Rotating conic tint */}
        <div
          className="absolute inset-[20%] rounded-full animate-aurora-spin opacity-60"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(59,91,181,0.14), rgba(201,162,39,0.10), transparent 55%, rgba(59,91,181,0.12))',
          }}
          aria-hidden="true"
        />

        {/* Core seal */}
        <div className="relative z-10 w-[46%] aspect-square rounded-full bg-gradient-to-br from-[#0D1630] to-[#0A1128] border border-[#C9A227]/40 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center gap-1.5">
          <div
            className="absolute inset-0 rounded-full animate-pulse-ring"
            style={{ border: '1.5px solid rgba(201,162,39,0.45)' }}
            aria-hidden="true"
          />
          <ShieldCheck size={40} className="text-[#C9A227]" />
        </div>

        {/* Corner gold ticks */}
        <span className="absolute left-[12%] top-[14%] w-6 h-px bg-[#C9A227]/50" aria-hidden="true" />
        <span className="absolute right-[12%] top-[14%] w-6 h-px bg-[#C9A227]/50" aria-hidden="true" />
        <span className="absolute left-[12%] bottom-[14%] w-6 h-px bg-[#C9A227]/50" aria-hidden="true" />
        <span className="absolute right-[12%] bottom-[14%] w-6 h-px bg-[#C9A227]/50" aria-hidden="true" />
      </div>
    </div>
  );
}
