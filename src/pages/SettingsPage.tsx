import { ArrowLeft, Layers, Moon, Zap } from 'lucide-react';
import { GlowButton } from '../components/GlowButton';
import { ScreenShell } from '../components/ScreenShell';
import { useGameStore } from '../store/useGameStore';

export function SettingsPage() {
  const compactCards = useGameStore((state) => state.settings.compactCards);
  const reduceMotion = useGameStore((state) => state.settings.reduceMotion);
  const setCompactCards = useGameStore((state) => state.setCompactCards);
  const setReduceMotion = useGameStore((state) => state.setReduceMotion);
  const resetToMenu = useGameStore((state) => state.resetToMenu);

  return (
    <ScreenShell
      eyebrow="Settings"
      title="Tune the experience"
      description="This is intentionally local only. No accounts, no servers, no room codes, no database, no pretending a couch game needs infrastructure."
      action={
        <GlowButton variant="ghost" onClick={resetToMenu}>
          <ArrowLeft size={18} /> Main Menu
        </GlowButton>
      }
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <section className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="rounded-2xl border border-sky-300/20 bg-sky-300/10 p-3 text-sky-200 w-fit">
            <Layers size={24} />
          </div>
          <h2 className="mt-6 text-2xl font-black text-white">Compact cards</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">Shows shorter player cards so larger draft pools are easier to scan on laptops and tablets.</p>
          <button
            onClick={() => setCompactCards(!compactCards)}
            className={`mt-6 w-full rounded-2xl border px-4 py-4 text-sm font-black uppercase tracking-[0.2em] transition ${compactCards ? 'border-sky-300/60 bg-sky-300/20 text-white' : 'border-white/10 bg-black/20 text-slate-300'}`}
          >
            {compactCards ? 'Enabled' : 'Disabled'}
          </button>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="rounded-2xl border border-orange-300/20 bg-orange-300/10 p-3 text-orange-200 w-fit">
            <Zap size={24} />
          </div>
          <h2 className="mt-6 text-2xl font-black text-white">Reduced motion</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">Minimises background animation for users who want a calmer interface.</p>
          <button
            onClick={() => setReduceMotion(!reduceMotion)}
            className={`mt-6 w-full rounded-2xl border px-4 py-4 text-sm font-black uppercase tracking-[0.2em] transition ${reduceMotion ? 'border-orange-300/60 bg-orange-300/20 text-white' : 'border-white/10 bg-black/20 text-slate-300'}`}
          >
            {reduceMotion ? 'Enabled' : 'Disabled'}
          </button>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="rounded-2xl border border-violet-300/20 bg-violet-300/10 p-3 text-violet-200 w-fit">
            <Moon size={24} />
          </div>
          <h2 className="mt-6 text-2xl font-black text-white">Dark theme</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">Locked on purpose. The product concept is sports arena energy, not sterile dashboard software.</p>
          <div className="mt-6 rounded-2xl border border-violet-300/40 bg-violet-300/15 px-4 py-4 text-sm font-black uppercase tracking-[0.2em] text-white">
            Always On
          </div>
        </section>
      </div>
    </ScreenShell>
  );
}
