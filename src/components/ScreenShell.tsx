import type { ReactNode } from 'react';

type ScreenShellProps = {
  children: ReactNode;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: ReactNode;
};

export function ScreenShell({ children, eyebrow, title, description, action }: ScreenShellProps) {
  return (
    <main className="relative z-10 mx-auto min-h-screen w-full max-w-7xl px-4 py-6 text-white sm:px-6 lg:px-8">
      {(eyebrow || title || description || action) && (
        <header className="mb-8 flex flex-col gap-5 rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30 backdrop-blur-xl md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            {eyebrow && <p className="mb-2 text-xs font-black uppercase tracking-[0.38em] text-sky-300">{eyebrow}</p>}
            {title && <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>}
            {description && <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      {children}
    </main>
  );
}
