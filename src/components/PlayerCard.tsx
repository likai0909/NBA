import { useEffect, useMemo, useState } from 'react';
import { Lock, Plus, WalletCards } from 'lucide-react';
import type { NBAPlayer } from '../types/player';
import { getPlayerCost } from '../utils/draft';

type PlayerCardProps = {
  player: NBAPlayer;
  mystery?: boolean;
  salary?: boolean;
  disabled?: boolean;
  compact?: boolean;
  ctaLabel?: string;
  onDraft?: (playerId: number) => void;
};

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const generatedAvatar = (name: string, seed = 0) => {
  const palette = ['#facc15', '#fb7185', '#60a5fa', '#c084fc', '#34d399', '#f97316', '#f43f5e', '#2dd4bf'];
  const accent = palette[Math.abs(seed) % palette.length];
  const initials = getInitials(name);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 520">
    <defs>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stop-color="#111827"/>
        <stop offset="55%" stop-color="#020617"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="400" height="520" rx="34" fill="url(#g)"/>
    <circle cx="200" cy="180" r="112" fill="${accent}" opacity="0.22" filter="url(#glow)"/>
    <circle cx="200" cy="174" r="86" fill="#fff7ed" opacity="0.92"/>
    <path d="M82 442c20-98 68-148 118-148s98 50 118 148" fill="#fff7ed" opacity="0.92"/>
    <text x="200" y="194" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="72" font-weight="900" fill="#020617">${initials}</text>
    <text x="200" y="486" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="900" fill="#ffffff" opacity="0.96">FRANCHISE CARD</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const isGeneratedAvatar = (src?: string) => !src || src.startsWith('data:image/svg+xml');

const normaliseWikiTitle = (title: string) => title.trim().replace(/\s+/g, '_');

const wikiTitleOverrides: Record<string, string[]> = {
  'Michael Jordan': ['Michael_Jordan'],
  'Larry Johnson': ['Larry_Johnson_(basketball,_born_1969)', 'Larry_Johnson_(basketball)'],
  'Jason Williams': ['Jason_Williams_(basketball,_born_1975)', 'Jason_Williams_(basketball)'],
  'Chris Mullin': ['Chris_Mullin_(basketball)'],
  'Mark Jackson': ['Mark_Jackson_(basketball)'],
  'Kenny Anderson': ['Kenny_Anderson_(basketball)'],
  'Bill Russell': ['Bill_Russell'],
  'Derrick Coleman': ['Derrick_Coleman'],
  'Jerry West': ['Jerry_West'],
  'Kevin Johnson': ['Kevin_Johnson_(basketball)'],
  'David Thompson': ['David_Thompson_(basketball)'],
  'Tom Chambers': ['Tom_Chambers'],
  'Richard Jefferson': ['Richard_Jefferson'],
  'Steve Smith': ['Steve_Smith_(basketball)'],
  'Mike Miller': ['Mike_Miller_(basketball,_born_1980)', 'Mike_Miller_(basketball)'],
  'Brandon Roy': ['Brandon_Roy'],
  'Glenn Robinson': ['Glenn_Robinson_(basketball,_born_1973)', 'Glenn_Robinson_(basketball)'],
  'Larry Nance': ['Larry_Nance'],
  'Larry Nance Jr.': ['Larry_Nance_Jr.'],
  'Tim Hardaway': ['Tim_Hardaway'],
  'Tim Hardaway Jr.': ['Tim_Hardaway_Jr.'],
  'Jalen Rose': ['Jalen_Rose'],
  'Juwan Howard': ['Juwan_Howard'],
  'Reggie Jackson': ['Reggie_Jackson_(basketball,_born_1990)', 'Reggie_Jackson_(basketball)'],
  'Bobby Jones': ['Bobby_Jones_(basketball,_born_1951)', 'Bobby_Jones_(basketball)'],
  'Doug Collins': ['Doug_Collins_(basketball)'],
  'Doug Christie': ['Doug_Christie_(basketball)'],
  'Eddie Jones': ['Eddie_Jones_(basketball)'],
  'Michael Cooper': ['Michael_Cooper'],
  'George Hill': ['George_Hill_(basketball)'],
  'Ron Harper': ['Ron_Harper'],
  'Dan Majerle': ['Dan_Majerle'],
  'Paul George': ['Paul_George'],
  'Anthony Davis': ['Anthony_Davis'],
  'Anthony Edwards': ['Anthony_Edwards_(basketball)'],
};

async function fetchWikiThumbnail(name: string): Promise<string | null> {
  const cached = window.localStorage.getItem(`wiki-player-photo:${name}`);
  if (cached) return cached === 'none' ? null : cached;

  const candidates = [
    ...(wikiTitleOverrides[name] ?? []),
    normaliseWikiTitle(name),
    `${normaliseWikiTitle(name)}_(basketball)`,
    `${normaliseWikiTitle(name)}_(basketball_player)`,
  ];

  for (const title of [...new Set(candidates)]) {
    try {
      const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
      if (!response.ok) continue;

      const data = await response.json();
      const description = `${data.description ?? ''} ${data.extract ?? ''}`.toLowerCase();
      const looksLikeBasketballPlayer =
        title.toLowerCase().includes('basketball') ||
        description.includes('basketball') ||
        description.includes('nba') ||
        description.includes('national basketball association');

      const thumbnail = data.originalimage?.source ?? data.thumbnail?.source;
      if (thumbnail && looksLikeBasketballPlayer) {
        window.localStorage.setItem(`wiki-player-photo:${name}`, thumbnail);
        return thumbnail;
      }
    } catch {
      // Continue to the generated fallback. A failed remote photo should never block gameplay.
    }
  }

  window.localStorage.setItem(`wiki-player-photo:${name}`, 'none');
  return null;
}

function PlayerPhoto({ player, compact }: { player: NBAPlayer; compact: boolean }) {
  const fallbackAvatar = useMemo(() => generatedAvatar(player.name, player.id), [player.id, player.name]);
  const firstSrc = isGeneratedAvatar(player.image) ? undefined : player.image;
  const [src, setSrc] = useState(firstSrc ?? fallbackAvatar);
  const [triedWiki, setTriedWiki] = useState(false);

  useEffect(() => {
    const resetSrc = isGeneratedAvatar(player.image) ? fallbackAvatar : player.image;
    setSrc(resetSrc);
    setTriedWiki(false);
  }, [fallbackAvatar, player.id, player.image]);

  useEffect(() => {
    let cancelled = false;

    if (!isGeneratedAvatar(player.image)) return;

    fetchWikiThumbnail(player.name).then((thumbnail) => {
      if (!cancelled && thumbnail) {
        setSrc(thumbnail);
      }
      if (!cancelled) setTriedWiki(true);
    });

    return () => {
      cancelled = true;
    };
  }, [player.id, player.image, player.name]);

  const handleError = () => {
    if (!triedWiki) {
      setTriedWiki(true);
      fetchWikiThumbnail(player.name).then((thumbnail) => setSrc(thumbnail ?? fallbackAvatar));
      return;
    }

    setSrc(fallbackAvatar);
  };

  return (
    <div className={`relative ${compact ? 'h-44' : 'h-60'} overflow-hidden bg-slate-950`}>
      <img
        src={src}
        alt={player.name}
        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={handleError}
      />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 to-transparent" />
    </div>
  );
}

export function PlayerCard({ player, mystery = false, salary = false, disabled = false, compact = false, ctaLabel, onDraft }: PlayerCardProps) {
  const cost = getPlayerCost(player.overall);

  return (
    <button
      disabled={disabled}
      onClick={() => onDraft?.(player.id)}
      className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/70 text-left shadow-2xl shadow-black/30 transition duration-300 enabled:cursor-pointer hover:-translate-y-1 hover:border-sky-300/50 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${disabled ? 'opacity-45' : ''}`}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(56,189,248,0.26),transparent_42%,rgba(249,115,22,0.24))] opacity-60" />
      <div className="absolute left-3 top-3 z-10 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-xs font-black text-white backdrop-blur-md">
        {player.position}
      </div>
      {salary && (
        <div className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full border border-emerald-300/20 bg-emerald-300/15 px-3 py-1 text-xs font-black text-emerald-200 backdrop-blur-md">
          <WalletCards size={13} /> ${cost}
        </div>
      )}
      <PlayerPhoto player={player} compact={compact} />
      <div className="relative p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-black leading-tight text-white">{player.name}</h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{player.franchiseLabel ?? player.team}</p>
            {player.eraLabel && <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-orange-200/80">{player.eraLabel}</p>}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-center">
            {mystery ? (
              <Lock size={20} className="text-slate-200" />
            ) : (
              <>
                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">OVR</p>
                <p className="text-2xl font-black text-white">{player.overall}</p>
              </>
            )}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-sky-200">
          <span>{ctaLabel ?? (mystery ? 'Mystery Pick' : 'Draft Player')}</span>
          <Plus size={16} />
        </div>
      </div>
    </button>
  );
}
