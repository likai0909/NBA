import { ArrowLeft, Crown, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DraftTracker } from '../components/DraftTracker';
import { GlowButton } from '../components/GlowButton';
import { PlayerCard } from '../components/PlayerCard';
import { RosterPanel } from '../components/RosterPanel';
import { TeamDrawBoard } from '../components/TeamDrawBoard';
import { ScreenShell } from '../components/ScreenShell';
import { useDraftMeta } from '../hooks/useDraftMeta';
import { useGameStore } from '../store/useGameStore';
import type { NBAPlayer, Position, RosterSlot } from '../types/player';
import { getBenchCount, getPlayerCost, getSalaryCapStatus, hasStarterSlotFilled } from '../utils/draft';

const positions: Array<'ALL' | Position> = ['ALL', 'PG', 'SG', 'SF', 'PF', 'C'];
const rosterSlots: RosterSlot[] = ['PG', 'SG', 'SF', 'PF', 'C', 'BENCH'];

const getSlotAvailableCount = (
  slot: RosterSlot,
  players: NBAPlayer[],
  drawnTeam?: string,
) => {
  const teamPlayers = drawnTeam ? players.filter((player) => player.team === drawnTeam) : players;

  if (slot === 'BENCH') {
    return teamPlayers.length;
  }

  return teamPlayers.filter((player) => player.position === slot).length;
};

const getFirstPlayableSlot = (
  team: { roster: Array<{ draftedSlot?: RosterSlot }> } | undefined,
  rosterSize: number,
  players: NBAPlayer[],
  drawnTeam?: string,
): RosterSlot => {
  if (!team) return 'PG';

  const filled = new Set(team.roster.map((player) => player.draftedSlot).filter(Boolean));
  const benchLimit = Math.max(0, rosterSize - 5);
  const benchCount = team.roster.filter((player) => player.draftedSlot === 'BENCH').length;

  const starterSlot = rosterSlots.find((slot) => {
    if (slot === 'BENCH') return false;
    if (filled.has(slot)) return false;
    return getSlotAvailableCount(slot, players, drawnTeam) > 0;
  });

  if (starterSlot) return starterSlot;

  if (benchLimit > benchCount && getSlotAvailableCount('BENCH', players, drawnTeam) > 0) {
    return 'BENCH';
  }

  return 'PG';
};

export function DraftPage() {
  const teams = useGameStore((state) => state.teams);
  const availablePlayers = useGameStore((state) => state.availablePlayers);
  const selectedMode = useGameStore((state) => state.selectedMode);
  const draftOrder = useGameStore((state) => state.draftOrder);
  const currentPickIndex = useGameStore((state) => state.currentPickIndex);
  const rosterSize = useGameStore((state) => state.rosterSize);
  const currentDrawnTeam = useGameStore((state) => state.currentDrawnTeam);
  const lastDraftError = useGameStore((state) => state.lastDraftError);
  const resetToMenu = useGameStore((state) => state.resetToMenu);
  const draftPlayer = useGameStore((state) => state.draftPlayer);
  const compactCards = useGameStore((state) => state.settings.compactCards);
  const reduceMotion = useGameStore((state) => state.settings.reduceMotion);
  const { currentTeam, currentRound, pickInRound, totalRounds, totalPicks, progress } = useDraftMeta();
  const [query, setQuery] = useState('');
  const [position, setPosition] = useState<'ALL' | Position>('ALL');
  const [selectedSlot, setSelectedSlot] = useState<RosterSlot>('PG');
  const [isDrawingTeam, setIsDrawingTeam] = useState(false);
  const [drawnTeamReady, setDrawnTeamReady] = useState(false);

  const hideRatingsDuringDraft = true;
  const salary = selectedMode === 'salary';
  const teamDraw = selectedMode === 'teamdraw' || selectedMode === 'alltimeteamdraw';
  const activeTeamIndex = draftOrder[currentPickIndex];

  useEffect(() => {
    if (!teamDraw || !currentDrawnTeam || reduceMotion) {
      setDrawnTeamReady(true);
      return;
    }

    setDrawnTeamReady(false);
    const timer = window.setTimeout(() => {
      setDrawnTeamReady(true);
    }, 1900);

    return () => window.clearTimeout(timer);
  }, [currentDrawnTeam, currentPickIndex, reduceMotion, teamDraw]);

  const cardsLockedByDraw = teamDraw && !drawnTeamReady;

  useEffect(() => {
    if (teamDraw) {
      setSelectedSlot(getFirstPlayableSlot(currentTeam, rosterSize, availablePlayers, currentDrawnTeam));
      setQuery('');
    }
  }, [availablePlayers, currentDrawnTeam, currentPickIndex, currentTeam, rosterSize, teamDraw]);

  const benchLimit = Math.max(0, rosterSize - 5);
  const benchFull = currentTeam ? getBenchCount(currentTeam) >= benchLimit : false;

  const slotAvailability = useMemo(() => {
    return rosterSlots.reduce<Record<RosterSlot, number>>((counts, slot) => {
      counts[slot] = getSlotAvailableCount(slot, availablePlayers, currentDrawnTeam);
      return counts;
    }, { PG: 0, SG: 0, SF: 0, PF: 0, C: 0, BENCH: 0 });
  }, [availablePlayers, currentDrawnTeam]);

  const filteredPlayers = useMemo(() => {
    return availablePlayers
      .filter((player) => {
        if (teamDraw && currentDrawnTeam && player.team !== currentDrawnTeam) return false;
        if (teamDraw && selectedSlot !== 'BENCH' && player.position !== selectedSlot) return false;
        if (!teamDraw && position !== 'ALL' && player.position !== position) return false;
        return true;
      })
      .filter((player) => `${player.name} ${player.team} ${player.franchiseLabel ?? ''} ${player.eraLabel ?? ''}`.toLowerCase().includes(query.toLowerCase()));
  }, [availablePlayers, currentDrawnTeam, position, query, selectedSlot, teamDraw]);

  const isSlotDisabled = (slot: RosterSlot) => {
    if (isDrawingTeam || cardsLockedByDraw) return true;
    if (!currentTeam) return true;
    if (slotAvailability[slot] <= 0) return true;
    if (slot === 'BENCH') return benchLimit <= 0 || benchFull;
    return hasStarterSlotFilled(currentTeam, slot);
  };

  const shouldHideTeamDrawCards = teamDraw && cardsLockedByDraw;

  return (
    <ScreenShell
      eyebrow={`${selectedMode.toUpperCase()} Draft`}
      title={currentTeam ? `${currentTeam.name} is on the clock` : 'Draft Board'}
      description={`Round ${currentRound} of ${totalRounds}. Pick ${pickInRound}. ${Math.max(0, totalPicks - currentPickIndex)} selections remaining. ${availablePlayers.length} players still on the board.`}
      action={
        <GlowButton variant="ghost" onClick={resetToMenu}>
          <ArrowLeft size={18} /> Quit Draft
        </GlowButton>
      }
    >
      <div className="mb-6 overflow-hidden rounded-full border border-white/10 bg-white/[0.06] p-1 shadow-2xl shadow-black/30">
        <div className="h-3 rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-orange-300 transition-all duration-500" style={{ width: `${progress}%` }} />
      </div>

      <div className={teamDraw ? "min-w-0 space-y-6" : "grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]"}>
        <section className="min-w-0 space-y-5">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-2xl border border-amber-300/30 bg-amber-300/10 text-amber-200">
                  <Crown size={24} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Current Pick</p>
                  <h2 className="text-2xl font-black text-white">{currentTeam?.name ?? 'Manager'}</h2>
                </div>
              </div>

              <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_auto] lg:w-[520px] lg:max-w-full">
                <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                  <Search size={18} className="text-slate-500" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search player or team"
                    className="w-full bg-transparent text-sm font-bold text-white outline-none placeholder:text-slate-600"
                  />
                </label>
                {!teamDraw && (
                  <div className="flex min-w-0 gap-2 overflow-x-auto">
                    {positions.map((candidate) => (
                      <button
                        key={candidate}
                        onClick={() => setPosition(candidate)}
                        className={`rounded-2xl border px-4 py-3 text-xs font-black transition ${position === candidate ? 'border-sky-300/60 bg-sky-300/20 text-white' : 'border-white/10 bg-black/30 text-slate-400 hover:bg-white/10'}`}
                      >
                        {candidate}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {salary && currentTeam && (
              <div className="mt-5 grid gap-3 rounded-[1.5rem] border border-emerald-300/20 bg-emerald-300/10 p-4 sm:grid-cols-3">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-emerald-200/80">Random Cap Roll</p>
                  <p className="mt-1 text-3xl font-black text-white">${currentTeam.startingBudget ?? 100}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">Remaining</p>
                  <p className="mt-1 text-3xl font-black text-white">${currentTeam.budget}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-400">Affordable Cards</p>
                  <p className="mt-1 text-3xl font-black text-white">{getSalaryCapStatus(currentTeam, rosterSize, availablePlayers).affordableCount}</p>
                </div>
                <p className="sm:col-span-3 text-xs font-bold leading-5 text-emerald-100/80">
                  Each manager gets a random cap. If a pick leaves you unable to afford your remaining roster spots, you are automatically eliminated.
                </p>
              </div>
            )}

            {lastDraftError && <p className="mt-4 rounded-2xl border border-rose-300/20 bg-rose-400/10 px-4 py-3 text-sm font-bold text-rose-200">{lastDraftError}</p>}
          </div>

          {teamDraw && (
            <TeamDrawBoard
              teams={teams}
              activeTeamId={currentTeam?.id}
              selectedSlot={selectedSlot}
              drawnTeam={currentDrawnTeam}
              reduceMotion={reduceMotion}
              isSlotDisabled={isSlotDisabled}
              onSelectSlot={setSelectedSlot}
              onDrawingChange={setIsDrawingTeam}
            />
          )}

          <DraftTracker teams={teams} draftOrder={draftOrder} currentPickIndex={currentPickIndex} />

          {shouldHideTeamDrawCards && (
            <div className="rounded-[2rem] border border-dashed border-cyan-300/20 bg-cyan-300/[0.07] p-8 text-center shadow-2xl shadow-cyan-950/20">
              <p className="text-2xl font-black text-white">Drawing the franchise...</p>
              <p className="mt-2 text-sm font-bold leading-6 text-slate-400">
                Player cards are locked until the draw lands, so nobody can guess the team early from the card list.
              </p>
            </div>
          )}

          {!shouldHideTeamDrawCards && teamDraw && filteredPlayers.length === 0 && (
            <div className="rounded-[2rem] border border-dashed border-white/15 bg-white/[0.04] p-8 text-center">
              <p className="text-2xl font-black text-white">No eligible players for this slot</p>
              <p className="mt-2 text-sm font-bold leading-6 text-slate-400">
                The drawn team may not have an available {selectedSlot} left. Switch to another open starter slot or use 6th Man.
              </p>
            </div>
          )}

          {!shouldHideTeamDrawCards && (
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPlayers.map((player) => {
              const disabled = (teamDraw && (isDrawingTeam || cardsLockedByDraw)) || (salary && currentTeam ? currentTeam.budget < getPlayerCost(player.overall) : false);
              return (
                <PlayerCard
                  key={player.id}
                  player={player}
                  mystery={hideRatingsDuringDraft}
                  salary={salary}
                  disabled={disabled}
                  compact={compactCards}
                  ctaLabel={teamDraw ? `Draft to ${selectedSlot === 'BENCH' ? '6TH' : selectedSlot}` : undefined}
                  onDraft={(playerId) => draftPlayer(playerId, teamDraw ? selectedSlot : undefined)}
                />
              );
            })}
          </div>
          )}
        </section>

        {!teamDraw && (
          <aside className="min-w-0 space-y-4 xl:sticky xl:top-6 xl:self-start">
            {teams.map((team, index) => (
              <RosterPanel
                key={team.id}
                team={team}
                active={index === activeTeamIndex}
                rosterSize={rosterSize}
                salaryMode={salary}
                mystery={hideRatingsDuringDraft}
              />
            ))}
          </aside>
        )}
      </div>
    </ScreenShell>
  );
}
