import type { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

type ModeCardProps = {
  title: string;
  subtitle: string;
  icon: ReactNode;
  badge?: string;
  onClick: () => void;
};

export function ModeCard({ title, subtitle, icon, badge, onClick }: ModeCardProps) {
  return (
    <button
      onClick={onClick}
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 text-left shadow-2xl shadow-black/30 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.09]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.28),transparent_38%)] opacity-0 transition group-hover:opacity-100" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-3 text-sky-300 shadow-inner shadow-white/5">{icon}</div>
        {badge && <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-amber-200">{badge}</span>}
      </div>
      <div className="relative mt-8">
        <h3 className="text-2xl font-black tracking-tight text-white">{title}</h3>
        <p className="mt-2 min-h-12 text-sm leading-6 text-slate-300">{subtitle}</p>
      </div>
      <div className="relative mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-[0.24em] text-sky-300">
        Select Mode <ChevronRight size={16} className="transition group-hover:translate-x-1" />
      </div>
    </button>
  );
}
