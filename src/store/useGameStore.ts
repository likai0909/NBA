import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { allTimePlayers } from '../data/allTimePlayers';
import type { BlindChallengeState, GameMode, GamePhase, NBAPlayer, RosterSlot, Team } from '../types/player';
import {
  canAffordToCompleteRoster,
  drawRandomTeamCodeForTeamDraw,
  generatePlayerPool,
  generateSnakeDraftOrder,
  getBenchCount,
  getPlayerCost,
  getRandomSalaryCap,
  getRosterLimit,
  getSalaryCapStatus,
  hasStarterSlotFilled,
  salaryCapValidation,
} from '../utils/draft';

type Settings = {
  compactCards: boolean;
  reduceMotion: boolean;
};

type DraftResponse = {
  ok: boolean;
  reason?: string;
};

type GameStore = {
  phase: GamePhase;
  selectedMode: GameMode;
  playerNames: string[];
  requestedPoolSize: number;
  rosterSize: number;
  teams: Team[];
  availablePlayers: NBAPlayer[];
  draftOrder: number[];
  currentPickIndex: number;
  currentDrawnTeam?: string;
  lastDraftError?: string;
  settings: Settings;
  blindChallenge: BlindChallengeState;
  setPhase: (phase: GamePhase) => void;
  chooseMode: (mode: GameMode) => void;
  startDraft: (mode: GameMode, names: string[], requestedPoolSize: number) => void;
  draftPlayer: (playerId: number, slot?: RosterSlot) => DraftResponse;
  resetToMenu: () => void;
  setCompactCards: (value: boolean) => void;
  setReduceMotion: (value: boolean) => void;
  generateBlindChallenge: () => void;
  voteBlindChallenge: (team: 'A' | 'B') => void;
  revealBlindChallenge: () => void;
};

type NextDraftState = {
  teams: Team[];
  currentPickIndex: number;
  currentDrawnTeam?: string;
  complete: boolean;
};

const initialBlindChallenge: BlindChallengeState = {
  teamA: [],
  teamB: [],
  revealed: false,
};

const isTeamDrawMode = (mode: GameMode) => mode === 'teamdraw' || mode === 'alltimeteamdraw';

const sourceByMode = (_mode: GameMode) => allTimePlayers;
const getPlayerIdentity = (player: NBAPlayer) => player.personId ?? player.name.toLowerCase();

const getRosterSizeForMode = (mode: GameMode, poolSize: number, teamCount: number) => {
  if (isTeamDrawMode(mode) || mode === 'salary') return 6;
  return getRosterLimit(poolSize, teamCount);
};

const getNextDraftState = (
  mode: GameMode,
  teams: Team[],
  availablePlayers: NBAPlayer[],
  draftOrder: number[],
  startIndex: number,
  rosterSize: number,
): NextDraftState => {
  const nextTeams = teams.map((team) => ({ ...team }));
  let index = startIndex;

  while (index < draftOrder.length) {
    const teamIndex = draftOrder[index];
    const team = nextTeams[teamIndex];

    if (!team || team.eliminated || team.roster.length >= rosterSize) {
      index += 1;
      continue;
    }

    if (mode === 'salary') {
      const status = getSalaryCapStatus(team, rosterSize, availablePlayers);
      if (!status.affordableCount || !status.canComplete) {
        nextTeams[teamIndex] = {
          ...team,
          eliminated: true,
          eliminationReason: !status.affordableCount
            ? 'No affordable players left on the board.'
            : 'Budget cannot cover the remaining roster spots.',
        };
        index += 1;
        continue;
      }
    }

    if (isTeamDrawMode(mode)) {
      const drawnTeam = drawRandomTeamCodeForTeamDraw(availablePlayers, team, rosterSize);
      if (!drawnTeam) {
        nextTeams[teamIndex] = {
          ...team,
          eliminated: true,
          eliminationReason: 'No legal franchise draw left for the open roster slots.',
        };
        index += 1;
        continue;
      }

      return {
        teams: nextTeams,
        currentPickIndex: index,
        currentDrawnTeam: drawnTeam,
        complete: false,
      };
    }

    return {
      teams: nextTeams,
      currentPickIndex: index,
      currentDrawnTeam: undefined,
      complete: false,
    };
  }

  return {
    teams: nextTeams,
    currentPickIndex: index,
    currentDrawnTeam: undefined,
    complete: true,
  };
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      phase: 'menu',
      selectedMode: 'standard',
      playerNames: ['Player 1', 'Player 2'],
      requestedPoolSize: 40,
      rosterSize: 5,
      teams: [],
      availablePlayers: [],
      draftOrder: [],
      currentPickIndex: 0,
      currentDrawnTeam: undefined,
      lastDraftError: undefined,
      settings: {
        compactCards: false,
        reduceMotion: false,
      },
      blindChallenge: initialBlindChallenge,
      setPhase: (phase) => set({ phase }),
      chooseMode: (mode) => set({ selectedMode: mode, phase: 'setup', lastDraftError: undefined }),
      startDraft: (mode, names, requestedPoolSize) => {
        const cleanNames = names
          .map((name, index) => name.trim() || `Player ${index + 1}`)
          .slice(0, 8);
        const source = sourceByMode(mode);
        const actualPoolSize = Math.min(source.length, Math.max(requestedPoolSize, cleanNames.length * 6));
        const pool = generatePlayerPool(source, actualPoolSize);
        const rosterSize = getRosterSizeForMode(mode, pool.length, cleanNames.length);
        const draftOrder = generateSnakeDraftOrder(cleanNames.length, rosterSize);
        const teams = cleanNames.map((name, index) => {
          const cap = mode === 'salary' ? getRandomSalaryCap() : 100;
          return {
            id: index,
            name,
            roster: [],
            budget: cap,
            startingBudget: cap,
            eliminated: false,
            eliminationReason: undefined,
          };
        });
        const nextState = getNextDraftState(mode, teams, pool, draftOrder, 0, rosterSize);

        set({
          phase: nextState.complete ? 'results' : 'draft',
          selectedMode: mode,
          playerNames: cleanNames,
          requestedPoolSize,
          rosterSize,
          teams: nextState.teams,
          availablePlayers: pool,
          draftOrder,
          currentPickIndex: nextState.currentPickIndex,
          currentDrawnTeam: nextState.currentDrawnTeam,
          lastDraftError: undefined,
        });
      },
      draftPlayer: (playerId, slot) => {
        const state = get();
        const player = state.availablePlayers.find((candidate) => candidate.id === playerId);
        const teamIndex = state.draftOrder[state.currentPickIndex];
        const currentTeam = state.teams[teamIndex];

        if (!player || !currentTeam) {
          return { ok: false, reason: 'Invalid pick.' };
        }

        if (currentTeam.eliminated) {
          return { ok: false, reason: `${currentTeam.name} has already been eliminated.` };
        }

        if (currentTeam.roster.length >= state.rosterSize) {
          return { ok: false, reason: `${currentTeam.name} already has a full roster.` };
        }

        if (isTeamDrawMode(state.selectedMode)) {
          if (!state.currentDrawnTeam || player.team !== state.currentDrawnTeam) {
            const reason = `${currentTeam.name} can only draft from the team drawn for this turn.`;
            set({ lastDraftError: reason });
            return { ok: false, reason };
          }

          if (!slot) {
            const reason = 'Choose a roster slot before drafting.';
            set({ lastDraftError: reason });
            return { ok: false, reason };
          }

          if (slot !== 'BENCH' && player.position !== slot) {
            const reason = `${player.name} is a ${player.position}. Draft him to ${player.position} or 6th Man.`;
            set({ lastDraftError: reason });
            return { ok: false, reason };
          }

          if (hasStarterSlotFilled(currentTeam, slot)) {
            const reason = `${currentTeam.name} already filled the ${slot} starter slot.`;
            set({ lastDraftError: reason });
            return { ok: false, reason };
          }

          const benchLimit = Math.max(0, state.rosterSize - 5);
          if (slot === 'BENCH' && getBenchCount(currentTeam) >= benchLimit) {
            const reason = `${currentTeam.name} has no 6th Man slot left.`;
            set({ lastDraftError: reason });
            return { ok: false, reason };
          }
        }

        if (state.selectedMode === 'salary' && !salaryCapValidation(currentTeam.budget, player)) {
          const reason = `${player.name} costs $${getPlayerCost(player.overall)}. ${currentTeam.name} only has $${currentTeam.budget} left.`;
          set({ lastDraftError: reason });
          return { ok: false, reason };
        }

        const pickedPlayer: NBAPlayer = isTeamDrawMode(state.selectedMode) ? { ...player, draftedSlot: slot } : player;
        const pickedIdentity = getPlayerIdentity(player);
        const nextAvailablePlayers = state.availablePlayers.filter((candidate) => {
          if (candidate.id === playerId) return false;
          return getPlayerIdentity(candidate) !== pickedIdentity;
        });
        const cost = state.selectedMode === 'salary' ? getPlayerCost(player.overall) : 0;

        let updatedTeams = state.teams.map((team, index) => {
          if (index !== teamIndex) return team;
          return {
            ...team,
            roster: [...team.roster, pickedPlayer],
            budget: team.budget - cost,
          };
        });

        if (state.selectedMode === 'salary') {
          const updatedTeam = updatedTeams[teamIndex];
          const remainingSlots = Math.max(0, state.rosterSize - updatedTeam.roster.length);
          const canStillFinish = canAffordToCompleteRoster(updatedTeam.budget, remainingSlots, nextAvailablePlayers);

          if (!canStillFinish) {
            updatedTeams = updatedTeams.map((team, index) =>
              index === teamIndex
                ? {
                    ...team,
                    eliminated: true,
                    eliminationReason: 'Auto loss: budget cannot cover the remaining roster spots.',
                  }
                : team,
            );
          }
        }

        const nextState = getNextDraftState(
          state.selectedMode,
          updatedTeams,
          nextAvailablePlayers,
          state.draftOrder,
          state.currentPickIndex + 1,
          state.rosterSize,
        );

        set({
          teams: nextState.teams,
          availablePlayers: nextAvailablePlayers,
          currentPickIndex: nextState.currentPickIndex,
          currentDrawnTeam: nextState.currentDrawnTeam,
          phase: nextState.complete ? 'results' : 'draft',
          lastDraftError: undefined,
        });

        return { ok: true };
      },
      resetToMenu: () =>
        set({
          phase: 'menu',
          selectedMode: 'standard',
          teams: [],
          availablePlayers: [],
          draftOrder: [],
          currentPickIndex: 0,
          currentDrawnTeam: undefined,
          lastDraftError: undefined,
          blindChallenge: initialBlindChallenge,
        }),
      setCompactCards: (value) => set((state) => ({ settings: { ...state.settings, compactCards: value } })),
      setReduceMotion: (value) => set((state) => ({ settings: { ...state.settings, reduceMotion: value } })),
      generateBlindChallenge: () => {
        const pool = generatePlayerPool(allTimePlayers, 10);
        set({
          phase: 'blind',
          blindChallenge: {
            teamA: pool.slice(0, 5),
            teamB: pool.slice(5, 10),
            revealed: false,
            userPick: undefined,
          },
        });
      },
      voteBlindChallenge: (team) =>
        set((state) => ({
          blindChallenge: {
            ...state.blindChallenge,
            userPick: team,
            revealed: true,
          },
        })),
      revealBlindChallenge: () =>
        set((state) => ({
          blindChallenge: {
            ...state.blindChallenge,
            revealed: true,
          },
        })),
    }),
    {
      name: 'nba-draft-battle-settings',
      partialize: (state) => ({ settings: state.settings }),
    },
  ),
);
