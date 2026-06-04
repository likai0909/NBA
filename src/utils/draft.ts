import type { NBAPlayer, RosterSlot, Team, TeamRatings, WinnerResult } from '../types/player';

const round = (value: number) => Math.round(value * 10) / 10;

export const shufflePlayers = <T,>(players: T[]): T[] => {
  const shuffled = [...players];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
};

export const generatePlayerPool = (players: NBAPlayer[], poolSize: number): NBAPlayer[] => {
  const safePoolSize = Math.max(1, Math.min(poolSize, players.length));
  return shufflePlayers(players).slice(0, safePoolSize);
};

export const generateSnakeDraftOrder = (teamCount: number, rounds: number): number[] => {
  const order: number[] = [];

  for (let roundIndex = 0; roundIndex < rounds; roundIndex += 1) {
    const roundOrder = Array.from({ length: teamCount }, (_, teamIndex) => teamIndex);
    if (roundIndex % 2 === 1) {
      roundOrder.reverse();
    }
    order.push(...roundOrder);
  }

  return order;
};

export const calculateTeamOverall = (players: NBAPlayer[]): TeamRatings => {
  if (!players.length) {
    return {
      overall: 0,
      offense: 0,
      defense: 0,
      shooting: 0,
      athleticism: 0,
      weightedScore: 0,
    };
  }

  const totals = players.reduce(
    (acc, player) => ({
      overall: acc.overall + player.overall,
      offense: acc.offense + player.offense,
      defense: acc.defense + player.defense,
      shooting: acc.shooting + player.shooting,
      athleticism: acc.athleticism + player.athleticism,
    }),
    { overall: 0, offense: 0, defense: 0, shooting: 0, athleticism: 0 },
  );

  const divisor = players.length;
  const ratings = {
    overall: round(totals.overall / divisor),
    offense: round(totals.offense / divisor),
    defense: round(totals.defense / divisor),
    shooting: round(totals.shooting / divisor),
    athleticism: round(totals.athleticism / divisor),
  };

  return {
    ...ratings,
    weightedScore: round(
      ratings.overall * 0.4 +
        ratings.offense * 0.2 +
        ratings.defense * 0.2 +
        ratings.shooting * 0.1 +
        ratings.athleticism * 0.1,
    ),
  };
};

export const calculateWinner = (teams: Team[]): WinnerResult[] => {
  return teams
    .map((team) => ({ team, ratings: calculateTeamOverall(team.roster) }))
    .sort((first, second) => {
      const firstEliminated = Boolean(first.team.eliminated);
      const secondEliminated = Boolean(second.team.eliminated);

      if (firstEliminated !== secondEliminated) {
        return firstEliminated ? 1 : -1;
      }

      return second.ratings.weightedScore - first.ratings.weightedScore;
    })
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
};

export const getPlayerCost = (overall: number): number => {
  if (overall >= 98) return 20;
  if (overall >= 95) return 18;
  if (overall >= 90) return 15;
  if (overall >= 85) return 10;
  if (overall >= 80) return 7;
  if (overall >= 75) return 5;
  return 3;
};

export const salaryCapRolls = [80, 90, 100, 110, 120, 130];

export const getRandomSalaryCap = (): number => {
  return salaryCapRolls[Math.floor(Math.random() * salaryCapRolls.length)] ?? 100;
};

export const getCheapestPlayerCost = (players: NBAPlayer[]): number => {
  if (!players.length) return Number.POSITIVE_INFINITY;
  return Math.min(...players.map((player) => getPlayerCost(player.overall)));
};

export const getAffordablePlayers = (players: NBAPlayer[], budgetRemaining: number): NBAPlayer[] => {
  return players.filter((player) => getPlayerCost(player.overall) <= budgetRemaining);
};

export const canAffordToCompleteRoster = (
  budgetRemaining: number,
  rosterSpotsLeft: number,
  availablePlayers: NBAPlayer[],
): boolean => {
  if (rosterSpotsLeft <= 0) return true;
  if (availablePlayers.length < rosterSpotsLeft) return false;

  const cheapestCosts = availablePlayers
    .map((player) => getPlayerCost(player.overall))
    .sort((first, second) => first - second)
    .slice(0, rosterSpotsLeft);

  if (cheapestCosts.length < rosterSpotsLeft) return false;

  return cheapestCosts.reduce((sum, cost) => sum + cost, 0) <= budgetRemaining;
};

export const getSalaryCapStatus = (team: Team, rosterSize: number, availablePlayers: NBAPlayer[]) => {
  const remainingSlots = Math.max(0, rosterSize - team.roster.length);
  const affordablePlayers = getAffordablePlayers(availablePlayers, team.budget);
  const canComplete = canAffordToCompleteRoster(team.budget, remainingSlots, availablePlayers);

  return {
    remainingSlots,
    affordableCount: affordablePlayers.length,
    canComplete,
    cheapestCost: getCheapestPlayerCost(availablePlayers),
  };
};

export const salaryCapValidation = (budgetRemaining: number, player: NBAPlayer): boolean => {
  return budgetRemaining >= getPlayerCost(player.overall);
};

export const calculateSpentBudget = (players: NBAPlayer[]) => {
  return players.reduce((total, player) => total + getPlayerCost(player.overall), 0);
};

export const getRosterLimit = (poolSize: number, teamCount: number) => {
  return Math.max(5, Math.min(8, Math.floor(poolSize / teamCount)));
};


export const getAvailableTeamCodes = (players: NBAPlayer[]): string[] => {
  return Array.from(new Set(players.map((player) => player.team))).filter(Boolean).sort();
};

export const drawRandomTeamCode = (players: NBAPlayer[]): string | undefined => {
  const teamCodes = getAvailableTeamCodes(players);
  if (!teamCodes.length) return undefined;
  return teamCodes[Math.floor(Math.random() * teamCodes.length)];
};

export const getOpenRosterSlots = (team: Team, rosterSize: number): RosterSlot[] => {
  const starterSlots: RosterSlot[] = ['PG', 'SG', 'SF', 'PF', 'C'];
  const openStarterSlots = starterSlots.filter((slot) => !hasStarterSlotFilled(team, slot));
  const benchLimit = Math.max(0, rosterSize - 5);

  if (getBenchCount(team) < benchLimit) {
    openStarterSlots.push('BENCH');
  }

  return openStarterSlots;
};

export const playerFitsOpenRoster = (player: NBAPlayer, openSlots: RosterSlot[]): boolean => {
  return openSlots.includes('BENCH') || openSlots.includes(player.position);
};

export const getEligiblePlayersForTeamDraw = (players: NBAPlayer[], team: Team, rosterSize: number): NBAPlayer[] => {
  const openSlots = getOpenRosterSlots(team, rosterSize);
  return players.filter((player) => playerFitsOpenRoster(player, openSlots));
};

export const drawRandomTeamCodeForTeamDraw = (players: NBAPlayer[], team: Team, rosterSize: number): string | undefined => {
  const eligiblePlayers = getEligiblePlayersForTeamDraw(players, team, rosterSize);
  const teamCodes = getAvailableTeamCodes(eligiblePlayers);
  if (!teamCodes.length) return undefined;
  return teamCodes[Math.floor(Math.random() * teamCodes.length)];
};

export const hasStarterSlotFilled = (team: Team, slot: RosterSlot): boolean => {
  if (slot === 'BENCH') return false;
  return team.roster.some((player) => player.draftedSlot === slot);
};

export const getBenchCount = (team: Team): number => {
  return team.roster.filter((player) => player.draftedSlot === 'BENCH').length;
};
