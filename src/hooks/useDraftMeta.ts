import { useGameStore } from '../store/useGameStore';

export const useDraftMeta = () => {
  const teams = useGameStore((state) => state.teams);
  const draftOrder = useGameStore((state) => state.draftOrder);
  const currentPickIndex = useGameStore((state) => state.currentPickIndex);
  const rosterSize = useGameStore((state) => state.rosterSize);

  const teamCount = teams.length || 1;
  const currentTeamIndex = draftOrder[currentPickIndex] ?? 0;
  const currentTeam = teams[currentTeamIndex];
  const currentRound = Math.floor(currentPickIndex / teamCount) + 1;
  const pickInRound = (currentPickIndex % teamCount) + 1;
  const totalPicks = draftOrder.length;
  const progress = totalPicks ? Math.min(100, (currentPickIndex / totalPicks) * 100) : 0;

  return {
    currentTeam,
    currentRound,
    pickInRound,
    totalRounds: rosterSize,
    totalPicks,
    progress,
  };
};
