import { ArrowLeft, Play, Users } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GlowButton } from '../components/GlowButton';
import { ScreenShell } from '../components/ScreenShell';
import { allTimePlayers } from '../data/allTimePlayers';
import { useGameStore } from '../store/useGameStore';

const modeCopy = {
  standard: {
    eyebrow: 'Classic Mode',
    title: 'Set up the draft room',
    description: 'A full 900-card franchise board with ratings hidden during the draft and revealed only at the end.',
  },
  mystery: {
    eyebrow: 'Mystery Mode',
    title: 'Draft without seeing ratings',
    description: 'The full 900-card board, no visible ratings, no obvious best pick, only instinct and arguments.',
  },
  salary: {
    eyebrow: 'Salary Cap Mode',
    title: 'Build under pressure',
    description: 'The full 900-card board with random salary caps. Ratings stay hidden, prices stay visible, and bad spending can knock you out.',
  },
  alltime: {
    eyebrow: 'All Time Mode',
    title: 'Draft from NBA history',
    description: 'The full all-time franchise card pool. Pick legends without seeing the final ratings until the reveal.',
  },
  alltimeteamdraw: {
    eyebrow: 'All Time Team Draw',
    title: 'Draw legendary franchises every turn',
    description: 'Each pick draws an all-time franchise pool. Multi-team legends appear as franchise cards, but once any version is drafted, every duplicate version locks out.',
  },
  teamdraw: {
    eyebrow: 'Team Draw Mode',
    title: 'Draft from a random franchise every turn',
    description: 'A franchise is drawn each pick. Draft from that team only and place the player into PG, SG, SF, PF, C or 6th Man.',
  },
};

export function GameSetup() {
  const selectedMode = useGameStore((state) => state.selectedMode);
  const startDraft = useGameStore((state) => state.startDraft);
  const resetToMenu = useGameStore((state) => state.resetToMenu);
  const sourceSize = allTimePlayers.length;
  const lockedFullPool = true;
  const [playerCount, setPlayerCount] = useState(4);
  const [poolSize, setPoolSize] = useState(sourceSize);
  const [names, setNames] = useState(['John', 'Mike', 'Sarah', 'David']);
  const copy = modeCopy[selectedMode];

  const minimumPool = playerCount * 5;
  const actualPoolSize = Math.min(sourceSize, Math.max(poolSize, minimumPool));
  const shownRounds = selectedMode === 'salary' || selectedMode === 'alltimeteamdraw' || selectedMode === 'teamdraw' ? 6 : Math.max(5, Math.min(8, Math.floor(actualPoolSize / playerCount)));


  const handlePlayerCount = (count: number) => {
    setPlayerCount(count);
    setNames((current) =>
      Array.from({ length: count }, (_, index) => current[index] ?? `Player ${index + 1}`),
    );
  };

  const poolOptions = useMemo(() => {
    if (lockedFullPool) return [sourceSize];
    const baseOptions = [24, 40, 60].filter((size) => size < sourceSize);
    return [...baseOptions, sourceSize];
  }, [lockedFullPool, sourceSize]);

  return (
    <ScreenShell
      eyebrow={copy.eyebrow}
      title={copy.title}
      description={copy.description}
      action={
        <GlowButton variant="ghost" onClick={resetToMenu}>
          <ArrowLeft size={18} /> Main Menu
        </GlowButton>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl border border-sky-300/20 bg-sky-300/10 p-3 text-sky-200">
              <Users size={22} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Step 1</p>
              <h2 className="text-2xl font-black text-white">Number of players</h2>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[2, 3, 4, 5, 6, 7, 8].map((count) => (
              <button
                key={count}
                onClick={() => handlePlayerCount(count)}
                className={`rounded-2xl border px-4 py-4 text-xl font-black transition ${playerCount === count ? 'border-sky-300/60 bg-sky-300/20 text-white shadow-xl shadow-sky-500/20' : 'border-white/10 bg-black/20 text-slate-300 hover:bg-white/10'}`}
              >
                {count}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.24em] text-slate-500">Player pool</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {poolOptions.map((size) => (
                <button
                  key={size}
                  onClick={() => setPoolSize(size)}
                  className={`rounded-2xl border px-4 py-4 text-lg font-black transition ${poolSize === size ? 'border-orange-300/60 bg-orange-300/20 text-white shadow-xl shadow-orange-500/20' : 'border-white/10 bg-black/20 text-slate-300 hover:bg-white/10'}`}
                >
                  {size === sourceSize ? `All ${sourceSize}` : size}
                </button>
              ))}
            </div>
            <p className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300">
              Actual draft pool: <strong className="text-white">{sourceSize}</strong> of <strong className="text-white">{sourceSize}</strong> available franchise cards. Every mode now uses the full all-time board. Ratings stay hidden during the draft, and franchise cards share a real-player lock, so drafting any LeBron removes every other LeBron card.
            </p>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">
          <div className="mb-6">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-500">Step 2</p>
            <h2 className="text-2xl font-black text-white">Name the managers</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {names.map((name, index) => (
              <label key={index} className="block rounded-2xl border border-white/10 bg-black/20 p-3">
                <span className="text-[10px] font-black uppercase tracking-[0.24em] text-slate-500">Player {index + 1}</span>
                <input
                  value={name}
                  onChange={(event) => {
                    const value = event.target.value;
                    setNames((current) => current.map((candidate, candidateIndex) => (candidateIndex === index ? value : candidate)));
                  }}
                  className="mt-2 w-full bg-transparent text-lg font-black text-white outline-none placeholder:text-slate-600"
                  placeholder={`Player ${index + 1}`}
                />
              </label>
            ))}
          </div>

          <div className="mt-8 grid gap-3 rounded-[1.75rem] border border-white/10 bg-black/20 p-4 sm:grid-cols-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">Managers</p>
              <p className="mt-1 text-3xl font-black text-white">{playerCount}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">Pool</p>
              <p className="mt-1 text-3xl font-black text-white">{actualPoolSize}</p>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">Rounds</p>
              <p className="mt-1 text-3xl font-black text-white">{shownRounds}</p>
            </div>
          </div>

          <div className="mt-8">
            <GlowButton fullWidth onClick={() => startDraft(selectedMode, names, lockedFullPool ? sourceSize : poolSize)}>
              <Play size={18} /> Start Draft
            </GlowButton>
          </div>
        </section>
      </div>
    </ScreenShell>
  );
}
