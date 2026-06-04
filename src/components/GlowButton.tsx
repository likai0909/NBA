import type { ButtonHTMLAttributes, ReactNode } from 'react';

type GlowButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  fullWidth?: boolean;
};

const variants = {
  primary: 'border-sky-300/40 bg-sky-400 text-slate-950 shadow-sky-500/30 hover:bg-sky-300',
  secondary: 'border-white/10 bg-white/10 text-white shadow-black/30 hover:bg-white/15',
  danger: 'border-rose-300/30 bg-rose-500/90 text-white shadow-rose-500/25 hover:bg-rose-400',
  ghost: 'border-white/10 bg-transparent text-slate-300 hover:bg-white/10 hover:text-white',
};

export function GlowButton({ children, variant = 'primary', fullWidth = false, className = '', ...props }: GlowButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 text-sm font-black uppercase tracking-[0.18em] shadow-xl transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
