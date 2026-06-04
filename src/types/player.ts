export type Position = 'PG' | 'SG' | 'SF' | 'PF' | 'C';

export type RosterSlot = Position | 'BENCH';

export type NBAPlayer = {
  id: number;
  name: string;
  team: string;
  position: Position;
  overall: number;
  offense: number;
  defense: number;
  shooting: number;
  athleticism: number;
  image: string;
  nbaId?: number;
  personId?: string;
  eraLabel?: string;
  franchiseLabel?: string;
  draftedSlot?: RosterSlot;
};

export type GameMode = 'standard' | 'mystery' | 'salary' | 'alltime' | 'teamdraw' | 'alltimeteamdraw';

export type GamePhase = 'menu' | 'setup' | 'draft' | 'results' | 'blind' | 'settings';

export type Team = {
  id: number;
  name: string;
  roster: NBAPlayer[];
  budget: number;
  startingBudget?: number;
  eliminated?: boolean;
  eliminationReason?: string;
};

export type TeamRatings = {
  overall: number;
  offense: number;
  defense: number;
  shooting: number;
  athleticism: number;
  weightedScore: number;
};

export type WinnerResult = {
  team: Team;
  ratings: TeamRatings;
  rank: number;
};

export type BlindChallengeState = {
  teamA: NBAPlayer[];
  teamB: NBAPlayer[];
  userPick?: 'A' | 'B';
  revealed: boolean;
};
