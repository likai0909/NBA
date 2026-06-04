import type { NBAPlayer, Position, Team } from '../types/player';
import { calculateTeamOverall, getPlayerCost } from '../utils/draft';

const positions: Position[] = ['PG', 'SG', 'SF', 'PF', 'C'];

type RosterPanelProps = {
  team: Team;
  active?: boolean;
  rosterSize: number;
  salaryMode?: boolean;
  mystery?: boolean;
};

const splitRoster = (roster: NBAPlayer[]) => {
  const used = new Set<number>();

  const starters = positions.map((position) => {
    const manuallyAssigned = roster.find((candidate) => candidate.draftedSlot === position && !used.has(candidate.id));
    const autoAssigned = roster.find(
      (candidate) => !candidate.draftedSlot && candidate.position === position && !used.has(candidate.id),
    );
    const player = manuallyAssigned ?? autoAssigned;
    if (player) used.add(player.id);
    return { position, player };
  });

  const bench = roster.filter((player) => player.draftedSlot === 'BENCH' || !used.has(player.id));
  return { starters, bench };
};

export function RosterPanel({ team, active = false, rosterSize, salaryMode = false, mystery = false }: RosterPanelProps) {
  const { starters, bench } = splitRoster(team.roster);
  const ratings = calculateTeamOverall(team.roster);

  return (
    <section className={`rounded-[1.75rem] border p-4 shadow-2xl backdrop-blur-xl transition ${active ? 'border-sky-300/60 bg-sky-300/10 shadow-sky-500/20' : 'border-white/10 bg-white/[0.05] shadow-black/30'}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">Team</p>
          <h3 className="mt-1 text-xl font-black text-white">{team.name}</h3>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">Roster</p>
          <p className="mt-1 text-xl font-black text-white">{team.roster.length}/{rosterSize}</p>
        </div>
      </div>

      {team.eliminated && (
        <div className="mt-3 rounded-2xl border border-rose-300/20 bg-rose-400/10 px-3 py-2 text-sm font-black text-rose-200">
          Eliminated{team.eliminationReason ? `: ${team.eliminationReason}` : ''}
        </div>
      )}

      {salaryMode && (
        <div className="mt-3 rounded-2xl border border-emerald-300/20 bg-emerald-300/10 px-3 py-2 text-sm font-black text-emerald-200">
          Budget remaining: ${team.budget} / ${team.startingBudget ?? 100}
        </div>
      )}

      <div className="mt-4 space-y-2">
        {starters.map(({ position, player }) => (
          <div key={position} className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-3 py-2">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-white/10 text-xs font-black text-sky-200">{position}</span>
              <span className={`text-sm font-bold ${player ? 'text-white' : 'text-slate-500'}`}>
                {player ? (
                  <span>
                    {player.name}
                    {player.franchiseLabel && <span className="ml-2 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">{player.team}</span>}
                  </span>
                ) : (
                  'Empty slot'
                )}
              </span>
            </div>
            <span className="text-sm font-black text-white">{player ? (mystery ? '??' : player.overall) : '--'}</span>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <p className="mb-2 text-[10px] font-black uppercase tracking-[0.24em] text-slate-500">6th Man / Bench</p>
        <div className="space-y-2">
          {bench.length ? (
            bench.map((player) => (
              <div key={player.id} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm">
                <span className="font-bold text-slate-200">{player.name}{player.franchiseLabel && <span className="ml-2 text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">{player.team}</span>}</span>
                <span className="font-black text-slate-300">{mystery ? '??' : player.overall}</span>
              </div>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/10 px-3 py-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-slate-600">
              No bench yet
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <p className="font-black uppercase tracking-[0.2em] text-slate-500">Avg OVR</p>
          <p className="mt-1 text-2xl font-black text-white">{mystery ? '??' : ratings.overall.toFixed(1)}</p>
        </div>
        {salaryMode && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <p className="font-black uppercase tracking-[0.2em] text-slate-500">Spent</p>
            <p className="mt-1 text-2xl font-black text-white">${(team.startingBudget ?? 100) - team.budget}</p>
          </div>
        )}
        {!salaryMode && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <p className="font-black uppercase tracking-[0.2em] text-slate-500">Value</p>
            <p className="mt-1 text-2xl font-black text-white">{mystery ? '??' : `$${team.roster.reduce((sum, player) => sum + getPlayerCost(player.overall), 0)}`}</p>
          </div>
        )}
      </div>
    </section>
  );
}
