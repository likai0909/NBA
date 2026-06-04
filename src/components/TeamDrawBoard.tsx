import { useEffect, useMemo, useState } from 'react';
import type { NBAPlayer, RosterSlot, Team } from '../types/player';
import { getTeamCodes, getTeamMeta } from '../data/teamMeta';

const lineupSlots: Array<{ slot: RosterSlot; label: string; helper: string }> = [
  { slot: 'PG', label: 'PG', helper: 'Select PG' },
  { slot: 'SG', label: 'SG', helper: 'Select SG' },
  { slot: 'SF', label: 'SF', helper: 'Select SF' },
  { slot: 'PF', label: 'PF', helper: 'Select PF' },
  { slot: 'C', label: 'C', helper: 'Select C' },
  { slot: 'BENCH', label: '6TH', helper: 'Select 6th Man' },
];

type TeamDrawBoardProps = {
  teams: Team[];
  activeTeamId?: number;
  selectedSlot: RosterSlot;
  drawnTeam?: string;
  reduceMotion?: boolean;
  isSlotDisabled: (slot: RosterSlot) => boolean;
  onSelectSlot: (slot: RosterSlot) => void;
  onDrawingChange?: (isDrawing: boolean) => void;
};

const getPlayerForSlot = (roster: NBAPlayer[], slot: RosterSlot) => {
  if (slot === 'BENCH') return roster.find((player) => player.draftedSlot === 'BENCH');
  return roster.find((player) => player.draftedSlot === slot || (!player.draftedSlot && player.position === slot));
};

const teamPanelAccent = (index: number) => (index % 2 === 0
  ? { label: 'Team A', primary: '#E11D48', secondary: '#7F1D1D', text: 'text-rose-300' }
  : { label: 'Team B', primary: '#0EA5E9', secondary: '#082F49', text: 'text-sky-300' });

const randomTeamCode = (finalTeam?: string) => {
  const teamCodes = getTeamCodes().filter((code) => code !== finalTeam);
  return teamCodes[Math.floor(Math.random() * teamCodes.length)] ?? finalTeam ?? 'NBA';
};

export function TeamDrawBoard({
  teams,
  activeTeamId,
  selectedSlot,
  drawnTeam,
  reduceMotion = false,
  isSlotDisabled,
  onSelectSlot,
  onDrawingChange,
}: TeamDrawBoardProps) {
  const [displayTeam, setDisplayTeam] = useState(drawnTeam);
  const [isDrawing, setIsDrawing] = useState(false);
  useEffect(() => {
    if (!drawnTeam) {
      setDisplayTeam(undefined);
      setIsDrawing(false);
      onDrawingChange?.(false);
      return;
    }

    if (reduceMotion) {
      setDisplayTeam(drawnTeam);
      setIsDrawing(false);
      onDrawingChange?.(false);
      return;
    }

    setIsDrawing(true);
    onDrawingChange?.(true);

    let tick = 0;
    const maxTicks = 22;
    const interval = window.setInterval(() => {
      tick += 1;
      setDisplayTeam(tick >= maxTicks ? drawnTeam : randomTeamCode(drawnTeam));

      if (tick >= maxTicks) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          setDisplayTeam(drawnTeam);
          setIsDrawing(false);
          onDrawingChange?.(false);
        }, 240);
      }
    }, 70);

    return () => {
      window.clearInterval(interval);
      onDrawingChange?.(false);
    };
  }, [drawnTeam, onDrawingChange, reduceMotion]);

  const shownTeam = useMemo(() => getTeamMeta(displayTeam ?? drawnTeam), [displayTeam, drawnTeam]);

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/45 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.22),transparent_42%)]" />

      {isDrawing && (
        <div className="absolute inset-0 z-20 grid place-items-center bg-slate-950/55 backdrop-blur-[2px]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/85 px-8 py-6 text-center shadow-2xl shadow-black/50">
            <p className="text-xs font-black uppercase tracking-[0.34em] text-slate-400">Drawing team</p>
            <div className="mt-4 flex items-center justify-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white p-2">
                {shownTeam.logo ? <img src={shownTeam.logo} alt={shownTeam.name} className="h-full w-full object-contain" /> : <span className="text-lg font-black text-slate-950">{shownTeam.code}</span>}
              </div>
              <p className="text-3xl font-black uppercase tracking-wide text-white">{shownTeam.name}</p>
            </div>
          </div>
        </div>
      )}

      <div className="relative grid gap-5 lg:grid-cols-2">
        {teams.map((team, index) => {
          const active = team.id === activeTeamId;
          const accent = teamPanelAccent(index);

          return (
            <div key={team.id} className={`rounded-[1.75rem] border p-4 transition ${active ? 'border-sky-300/60 bg-sky-300/10 shadow-xl shadow-sky-500/10' : 'border-white/10 bg-white/[0.035]'}`}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className={`text-xs font-black uppercase tracking-[0.28em] ${accent.text}`}>{accent.label}</p>
                  <h3 className="mt-1 text-2xl font-black text-white sm:text-3xl">{team.name}</h3>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">Roster</p>
                  <p className="text-xl font-black text-white">{team.roster.length}/6</p>
                </div>
              </div>

              {team.eliminated && (
                <div className="mb-3 rounded-2xl border border-rose-300/20 bg-rose-400/10 px-3 py-2 text-xs font-black uppercase tracking-[0.16em] text-rose-200">
                  Eliminated
                </div>
              )}

              <div className="space-y-3">
                {lineupSlots.map(({ slot, label, helper }) => {
                  const player = getPlayerForSlot(team.roster, slot);
                  const disabled = isDrawing || !active || Boolean(player) || isSlotDisabled(slot);
                  const selected = active && selectedSlot === slot && !isDrawing;

                  return (
                    <button
                      key={slot}
                      disabled={disabled}
                      onClick={() => onSelectSlot(slot)}
                      className={`grid h-20 w-full grid-cols-[5.6rem_minmax(0,1fr)] overflow-hidden rounded-2xl border text-left transition enabled:cursor-pointer disabled:cursor-not-allowed sm:h-24 sm:grid-cols-[6.4rem_minmax(0,1fr)] ${selected ? 'border-sky-300 bg-sky-300/15' : 'border-white/15 bg-black/35 hover:bg-white/[0.07]'} ${disabled && !player ? 'opacity-45' : ''}`}
                    >
                      <span
                        className="flex h-full w-full items-center justify-center text-2xl font-black leading-none text-white sm:text-3xl"
                        style={{ background: `linear-gradient(135deg, ${accent.primary}, ${accent.secondary})` }}
                      >
                        {label}
                      </span>

                      <span className="flex min-w-0 flex-col justify-center px-4 py-3 sm:px-5">
                        <span className={`block truncate text-base font-black sm:text-xl ${player ? 'text-white' : 'text-slate-300'}`}>
                          {player ? player.name : `+ ${helper}`}
                        </span>
                        {player && (
                          <span className="mt-1 block truncate text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 sm:text-xs">
                            {player.eraLabel ?? player.franchiseLabel ?? `${player.team} Franchise Card`}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative mt-6 flex flex-col items-center justify-center gap-3 text-center">
        <p className="text-xs font-black uppercase tracking-[0.34em] text-slate-400">Drafting From</p>
        <div
          className={`flex w-full max-w-xl items-center justify-center gap-5 rounded-[2rem] border border-white/15 px-6 py-5 shadow-2xl transition duration-300 ${isDrawing ? 'scale-[1.015]' : 'scale-100'}`}
          style={{
            background: `linear-gradient(135deg, ${shownTeam.primary}, ${shownTeam.secondary})`,
            color: shownTeam.text,
            boxShadow: `0 28px 70px ${shownTeam.primary}55`,
          }}
        >
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white p-2 shadow-xl shadow-black/20 sm:h-20 sm:w-20">
            {shownTeam.logo ? <img src={shownTeam.logo} alt={shownTeam.name} className="h-full w-full object-contain" /> : <span className="text-xl font-black text-slate-950">{shownTeam.code}</span>}
          </div>
          <div className="min-w-0 text-left">
            <p className="text-xs font-black uppercase tracking-[0.3em] opacity-80">{shownTeam.code}</p>
            <p className="truncate text-2xl font-black uppercase tracking-wide text-white sm:text-4xl">{shownTeam.name}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
