import { ArrowLeft, Eye, EyeOff, Shuffle } from 'lucide-react';
import { GlowButton } from '../components/GlowButton';
import { PlayerCard } from '../components/PlayerCard';
import { StatBar } from '../components/StatBar';
import { ScreenShell } from '../components/ScreenShell';
import { useGameStore } from '../store/useGameStore';
import { calculateTeamOverall } from '../utils/draft';

export function BlindChallengePage() {
  const blindChallenge = useGameStore((state) => state.blindChallenge);
  const generateBlindChallenge = useGameStore((state) => state.generateBlindChallenge);
  const voteBlindChallenge = useGameStore((state) => state.voteBlindChallenge);
  const revealBlindChallenge = useGameStore((state) => state.revealBlindChallenge);
  const resetToMenu = useGameStore((state) => state.resetToMenu);

  const teamARatings = calculateTeamOverall(blindChallenge.teamA);
  const teamBRatings = calculateTeamOverall(blindChallenge.teamB);
  const actualWinner = teamARatings.weightedScore >= teamBRatings.weightedScore ? 'A' : 'B';
  const userWasRight = blindChallenge.userPick ? blindChallenge.userPick === actualWinner : undefined;

  return (
    <ScreenShell
      eyebrow="Blind Team Challenge"
      title="Which team wins?"
      description="Two random five man teams. Pick before the ratings appear. This is where fake ball knowledge gets exposed quickly."
      action={
        <div className="flex flex-wrap gap-3">
          <GlowButton variant="secondary" onClick={generateBlindChallenge}>
            <Shuffle size={18} /> New Matchup
          </GlowButton>
          <GlowButton variant="ghost" onClick={resetToMenu}>
            <ArrowLeft size={18} /> Menu
          </GlowButton>
        </div>
      }
    >
      {blindChallenge.revealed && (
        <section className={`mb-6 rounded-[2rem] border p-5 text-center shadow-2xl backdrop-blur-xl ${userWasRight ? 'border-emerald-300/30 bg-emerald-300/10 shadow-emerald-500/20' : 'border-rose-300/30 bg-rose-300/10 shadow-rose-500/20'}`}>
          <p className="text-sm font-black uppercase tracking-[0.3em] text-slate-300">Reveal</p>
          <h2 className="mt-2 text-3xl font-black text-white">
            Team {actualWinner} wins{blindChallenge.userPick ? userWasRight ? '. You called it.' : '. Wrong pick.' : '.'}
          </h2>
        </section>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {[
          { id: 'A' as const, label: 'Team A', players: blindChallenge.teamA, ratings: teamARatings },
          { id: 'B' as const, label: 'Team B', players: blindChallenge.teamB, ratings: teamBRatings },
        ].map((team) => (
          <section key={team.id} className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Random Lineup</p>
                <h2 className="text-3xl font-black text-white">{team.label}</h2>
              </div>
              <GlowButton variant={blindChallenge.userPick === team.id ? 'primary' : 'secondary'} onClick={() => voteBlindChallenge(team.id)}>
                <EyeOff size={18} /> Pick {team.id}
              </GlowButton>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {team.players.map((player) => (
                <PlayerCard key={player.id} player={player} mystery={!blindChallenge.revealed} compact />
              ))}
            </div>

            {blindChallenge.revealed ? (
              <div className="mt-6 space-y-4 rounded-[1.75rem] border border-white/10 bg-black/20 p-4">
                <StatBar label="Overall" value={team.ratings.overall} />
                <StatBar label="Offense" value={team.ratings.offense} />
                <StatBar label="Defense" value={team.ratings.defense} />
                <StatBar label="Shooting" value={team.ratings.shooting} />
                <StatBar label="Athleticism" value={team.ratings.athleticism} />
              </div>
            ) : (
              <GlowButton className="mt-6" variant="ghost" fullWidth onClick={revealBlindChallenge}>
                <Eye size={18} /> Reveal Without Voting
              </GlowButton>
            )}
          </section>
        ))}
      </div>
    </ScreenShell>
  );
}
