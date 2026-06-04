import { Dice5, EyeOff, Flame, Settings, Shuffle, Sparkles, Trophy, Users, WalletCards } from 'lucide-react';
import { GlowButton } from '../components/GlowButton';
import { ModeCard } from '../components/ModeCard';
import { ScreenShell } from '../components/ScreenShell';
import { useGameStore } from '../store/useGameStore';

export function MainMenu() {
  const chooseMode = useGameStore((state) => state.chooseMode);
  const setPhase = useGameStore((state) => state.setPhase);
  const generateBlindChallenge = useGameStore((state) => state.generateBlindChallenge);

  return (
    <ScreenShell>
      <section className="space-y-8 py-4 sm:py-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.30),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(249,115,22,0.24),transparent_40%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-sky-300/20 bg-sky-300/10 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-sky-200">
                Local Couch Multiplayer
              </div>
              <h1 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-8xl">
                NBA Draft Battle
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
                Draft from a full 900-card all-time franchise board. Ratings stay hidden during the draft, so nobody can just pick the highest overall and pretend that is strategy.
              </p>
            </div>

            <div className="grid gap-3 rounded-[2rem] border border-white/10 bg-black/20 p-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[
                ['2 to 8', 'Friends'],
                ['900', 'Cards'],
                ['Hidden', 'Draft Ratings'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-white/[0.05] p-4 text-center">
                  <p className="text-2xl font-black text-white">{value}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
            <GlowButton onClick={() => chooseMode('alltimeteamdraw')} fullWidth>
              <Dice5 size={18} /> Play Team Draw
            </GlowButton>
            <GlowButton onClick={() => chooseMode('mystery')} variant="secondary" fullWidth>
              <EyeOff size={18} /> Mystery Draft
            </GlowButton>
            <GlowButton onClick={generateBlindChallenge} variant="ghost" fullWidth>
              <Shuffle size={18} /> Blind Challenge
            </GlowButton>
          </div>
        </div>

        <div>
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.28em] text-sky-300">Select Mode</p>
              <h2 className="mt-2 text-3xl font-black text-white">Choose your draft format</h2>
            </div>
            <GlowButton variant="ghost" onClick={() => setPhase('settings')}>
              <Settings size={18} /> Settings
            </GlowButton>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <ModeCard
              title="Team Draw Draft"
              subtitle="Each turn draws a franchise. Draft one player from that team into PG, SG, SF, PF, C or Bench."
              icon={<Dice5 size={26} />}
              badge="Best Mode"
              onClick={() => chooseMode('alltimeteamdraw')}
            />
            <ModeCard
              title="Mystery Draft"
              subtitle="Full 900-card board. Ratings are hidden until the final reveal, so the room has to trust ball knowledge."
              icon={<Sparkles size={26} />}
              badge="Ratings Hidden"
              onClick={() => chooseMode('mystery')}
            />
            <ModeCard
              title="Salary Cap Draft"
              subtitle="Draft from all franchise cards with random caps. Spend badly and you can be knocked out before the final reveal."
              icon={<WalletCards size={26} />}
              badge="Random Cap"
              onClick={() => chooseMode('salary')}
            />
            <ModeCard
              title="Standard Snake Draft"
              subtitle="Classic couch draft using the full all-time board. Ratings hidden during picks, revealed after."
              icon={<Users size={26} />}
              onClick={() => chooseMode('standard')}
            />
            <ModeCard
              title="All Time Draft"
              subtitle="A pure legends draft with franchise cards and duplicate real-player lockout."
              icon={<Trophy size={26} />}
              badge="900 Cards"
              onClick={() => chooseMode('alltime')}
            />
            <ModeCard
              title="Blind Team Challenge"
              subtitle="Generate two random teams, vote first, then reveal which squad actually wins."
              icon={<Flame size={26} />}
              badge="Quick Game"
              onClick={generateBlindChallenge}
            />
          </div>
        </div>
      </section>
    </ScreenShell>
  );
}
