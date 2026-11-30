'use client';

import { useEffect, useState } from 'react';

const THEMES = [
  { id: 'focus', name: 'Prism Focus', role: 'Read and refract', accent: '#53c9ff', second: '#7667f5', glow: 'rgba(83,201,255,.28)' },
  { id: 'play', name: 'Prism Play', role: 'Learn through movement', accent: '#45e3a1', second: '#53b7ff', glow: 'rgba(69,227,161,.28)' },
  { id: 'word', name: 'Prism Word', role: 'Reflect and understand', accent: '#c084fc', second: '#f0a6ca', glow: 'rgba(192,132,252,.28)' },
  { id: 'forge', name: 'Prism Forge', role: 'Untangle and build', accent: '#ffbd63', second: '#ff7d9a', glow: 'rgba(255,189,99,.28)' },
] as const;

export default function PrismVisualPreviewPage() {
  const [active, setActive] = useState(0);
  const [pointer, setPointer] = useState({ x: 50, y: 32 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const theme = THEMES[active];

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  return (
    <main
      onPointerMove={(event) => {
        if (reducedMotion) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setPointer({
          x: ((event.clientX - rect.left) / rect.width) * 100,
          y: ((event.clientY - rect.top) / rect.height) * 100,
        });
      }}
      style={{
        '--accent': theme.accent,
        '--second': theme.second,
        '--glow': theme.glow,
        background: `radial-gradient(520px circle at ${pointer.x}% ${pointer.y}%, ${theme.glow}, transparent 68%), #080b18`,
      } as React.CSSProperties}
      className="min-h-screen overflow-hidden px-5 py-8 text-slate-100 transition-[background] duration-700 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-[#10172c] shadow-[0_0_32px_var(--glow)]"><img src="/prism-icon-transparent-128.png" alt="Dassah's Prism Engine" className="h-full w-full object-contain p-1" /></span>
            <div>
              <p className="text-sm font-black tracking-tight">Dassah&apos;s Prism Engine</p>
              <p className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12c4-8 14-8 19 0l3 3M2 12c4 8 14 8 19 0l3-3" /></svg>Powered by Grace</p>
            </div>
          </div>
          <span className="rounded-full border border-white/15 bg-white/[.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Review-only visual preview</span>
        </div>

        <section className="grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-xs font-black uppercase tracking-[.24em]" style={{ color: 'var(--accent)' }}>One mark · four moods</p>
            <h1 className="max-w-xl text-4xl font-black tracking-[-.04em] sm:text-6xl">The prism changes mood, not identity.</h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">This is not four different logos. It is one Dassah&apos;s Prism Engine mark: Focus, Play, Word, and Forge each change only the surrounding accent light, so the product stays recognisable while the mood tells you where you are.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {THEMES.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition ${active === index ? 'border-white/50 bg-white/15 text-white' : 'border-white/10 bg-white/[.04] text-slate-400 hover:border-white/25 hover:text-white'}`}
                  style={active === index ? { boxShadow: `0 0 24px ${item.glow}` } : undefined}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="relative min-h-[390px] rounded-[2rem] border border-white/15 bg-white/[.055] p-6 shadow-2xl backdrop-blur-xl sm:p-10">
            <div className="absolute inset-0 rounded-[2rem] opacity-60 transition-colors duration-700" style={{ background: `linear-gradient(135deg, ${theme.accent}12, transparent 45%, ${theme.second}18)` }} />
            <div className="relative flex h-full min-h-[330px] flex-col items-center justify-center text-center">
              <div className="relative">
                {!reducedMotion && <div className="absolute -inset-16 rounded-full blur-3xl transition-colors duration-700" style={{ background: `radial-gradient(circle, ${theme.glow}, transparent 68%)` }} />}
                <span className="relative flex h-56 w-56 items-center justify-center rounded-[3.4rem] border border-white/20 bg-[#10172c] shadow-[0_0_70px_var(--glow)] transition-transform duration-700 hover:scale-[1.03] sm:h-64 sm:w-64"><img src="/prism-icon-transparent-512.png" alt="Liquid-glass Dassah's Prism Engine mark" className="h-full w-full object-contain p-2" /></span>
              </div>
              <p className="mt-6 text-xl font-black" style={{ color: 'var(--accent)' }}>{theme.name}</p>
              <p className="mt-1 text-sm text-slate-400">{theme.role}</p>
              <div className="mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-slate-500"><span className="h-2 w-2 rounded-full" style={{ background: 'var(--accent)', boxShadow: '0 0 14px var(--accent)' }} /> Pointer light follows gently · touch selects</div>
            </div>
          </div>
        </section>

        <p className="mt-10 text-center text-xs text-slate-500">This route is for visual review only. It does not change provider cascades, refraction behavior, quotas, or user data.</p>
      </div>
    </main>
  );
}
