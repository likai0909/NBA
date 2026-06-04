import type { Team } from '../types/player';

type DraftTrackerProps = {
  teams: Team[];
  draftOrder: number[];
  currentPickIndex: number;
};

export function DraftTracker({ teams, draftOrder, currentPickIndex }: DraftTrackerProps) {
  const visiblePicks = draftOrder.slice(Math.max(0, currentPickIndex - 4), currentPickIndex + 10);
  const offset = Math.max(0, currentPickIndex - 4);

  return (
    <div className="min-w-0 rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Draft Order</p>
        <p className="text-xs font-bold text-slate-500">Snake logic active</p>
      </div>
      <div className="flex min-w-0 gap-2 overflow-x-auto pb-1">
        {visiblePicks.map((teamIndex, index) => {
          const pickNumber = offset + index;
          const active = pickNumber === currentPickIndex;
          const picked = pickNumber < currentPickIndex;
          const team = teams[teamIndex];
          return (
            <div key={`${pickNumber}-${teamIndex}`} className={`min-w-36 rounded-2xl border px-3 py-3 ${active ? 'border-sky-300/60 bg-sky-300/15' : picked ? 'border-emerald-300/20 bg-emerald-300/10' : 'border-white/10 bg-black/20'}`}>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">Pick {pickNumber + 1}</p>
              <p className="mt-1 truncate text-sm font-black text-white">{team?.name ?? 'Team'}</p>
              <p className="mt-1 text-[11px] font-bold text-slate-500">{active ? 'On the clock' : picked ? 'Complete' : 'Upcoming'}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
