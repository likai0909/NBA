import { Home, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { GlowButton } from '../components/GlowButton';
import { RosterPanel } from '../components/RosterPanel';
import { ScreenShell } from '../components/ScreenShell';
import { TeamScoreCard } from '../components/TeamScoreCard';
import { useGameStore } from '../store/useGameStore';
import { calculateWinner } from '../utils/draft';

export function ResultsPage() {
  const teams = useGameStore((state) => state.teams);
  const selectedMode = useGameStore((state) => state.selectedMode);
  const rosterSize = useGameStore((state) => state.rosterSize);
  const resetToMenu = useGameStore((state) => state.resetToMenu);
  const startDraft = useGameStore((state) => state.startDraft);
  const playerNames = useGameStore((state) => state.playerNames);
  const requestedPoolSize = useGameStore((state) => state.requestedPoolSize);
  const rankings = calculateWinner(teams);
  const winner = rankings[0];

  return (
    <ScreenShell
      eyebrow={selectedMode === 'mystery' ? 'Ratings Revealed' : 'Final Results'}
      title={winner ? `${winner.team.name} wins` : 'Results'}
      description="Winner score uses 40% overall, 20% offense, 20% defense, 10% shooting, and 10% athleticism. No vibes. No excuses."
      action={
        <div className="flex flex-wrap gap-3">
          <GlowButton variant="secondary" onClick={() => startDraft(selectedMode, playerNames, requestedPoolSize)}>
            <RotateCcw size={18} /> Rematch
          </GlowButton>
          <GlowButton variant="ghost" onClick={resetToMenu}>
            <Home size={18} /> Menu
          </GlowButton>
        </div>
      }
    >
      {winner && (
        <section className="relative mb-6 overflow-hidden rounded-[2.5rem] border border-amber-300/40 bg-amber-300/10 p-8 text-center shadow-2xl shadow-amber-500/20 backdrop-blur-xl">
          <div className="celebration absolute inset-0 opacity-50" />
          <div className="relative mx-auto grid h-20 w-20 place-items-center rounded-full border border-amber-200/50 bg-amber-300 text-slate-950 shadow-2xl shadow-amber-400/30">
            <Trophy size={42} />
          </div>
          <p className="relative mt-6 text-sm font-black uppercase tracking-[0.38em] text-amber-200">Winner</p>
          <h2 className="relative mt-2 text-5xl font-black tracking-tight text-white sm:text-6xl">{winner.team.name}</h2>
          <p className="relative mt-3 text-lg font-bold text-slate-200">Championship score: {winner.ratings.weightedScore.toFixed(1)}</p>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <section className="space-y-4">
          {rankings.map((entry) => (
            <TeamScoreCard key={entry.team.id} team={entry.team} rank={entry.rank} winner={entry.rank === 1} />
          ))}
        </section>

        <aside className="space-y-4">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-sky-300/20 bg-sky-300/10 p-3 text-sky-200">
                <Sparkles size={22} />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Roster Review</p>
                <h3 className="text-2xl font-black text-white">Lineups</h3>
              </div>
            </div>
          </div>
          {rankings.map((entry) => (
            <RosterPanel key={entry.team.id} team={entry.team} rosterSize={rosterSize} salaryMode={selectedMode === 'salary'} mystery={false} />
          ))}
        </aside>
      </div>
    </ScreenShell>
  );
}
