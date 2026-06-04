type StatBarProps = {
  label: string;
  value: number;
  max?: number;
};

export function StatBar({ label, value, max = 100 }: StatBarProps) {
  const width = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs font-black uppercase tracking-[0.2em] text-slate-400">
        <span>{label}</span>
        <span className="text-white">{value.toFixed(1)}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-orange-300 shadow-lg shadow-sky-500/30" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
