import type { Team } from '../types/player';
import { calculateTeamOverall } from '../utils/draft';
import { StatBar } from './StatBar';

type TeamScoreCardProps = {
  team: Team;
  rank?: number;
  winner?: boolean;
};

export function TeamScoreCard({ team, rank, winner = false }: TeamScoreCardProps) {
  const ratings = calculateTeamOverall(team.roster);
  const eliminated = Boolean(team.eliminated);

  return (
    <section className={`relative overflow-hidden rounded-[2rem] border p-5 shadow-2xl backdrop-blur-xl ${winner ? 'border-amber-300/50 bg-amber-300/10 shadow-amber-400/20' : eliminated ? 'border-rose-300/30 bg-rose-400/10 shadow-rose-950/20' : 'border-white/10 bg-white/[0.06] shadow-black/30'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),transparent_42%)]" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">{rank ? `Rank ${rank}` : 'Team'}</p>
          <h3 className="mt-1 text-2xl font-black text-white">{team.name}</h3>
          <p className="mt-2 text-sm text-slate-400">{eliminated ? team.eliminationReason : team.roster.map((player) => player.name).join(', ')}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-black/30 px-5 py-4 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">{eliminated ? 'Status' : 'Score'}</p>
          <p className="text-4xl font-black text-white">{eliminated ? 'OUT' : ratings.weightedScore.toFixed(1)}</p>
        </div>
      </div>
      <div className="relative mt-6 space-y-4">
        <StatBar label="Overall" value={ratings.overall} />
        <StatBar label="Offense" value={ratings.offense} />
        <StatBar label="Defense" value={ratings.defense} />
        <StatBar label="Shooting" value={ratings.shooting} />
        <StatBar label="Athleticism" value={ratings.athleticism} />
      </div>
    </section>
  );
}
