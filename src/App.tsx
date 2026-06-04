import { BlindChallengePage } from './pages/BlindChallengePage';
import { DraftPage } from './pages/DraftPage';
import { GameSetup } from './pages/GameSetup';
import { MainMenu } from './pages/MainMenu';
import { ResultsPage } from './pages/ResultsPage';
import { SettingsPage } from './pages/SettingsPage';
import { useGameStore } from './store/useGameStore';

export default function App() {
  const phase = useGameStore((state) => state.phase);
  const reduceMotion = useGameStore((state) => state.settings.reduceMotion);

  return (
    <div className={`min-h-screen overflow-x-hidden bg-slate-950 ${reduceMotion ? 'motion-reduce' : ''}`}>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.28),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(249,115,22,0.18),transparent_26%),linear-gradient(135deg,#020617_0%,#0f172a_45%,#111827_100%)]" />
      <div className="arena-lines fixed inset-0 opacity-30" />
      <div className="floating-orb left-[7%] top-[15%] bg-sky-400/30" />
      <div className="floating-orb right-[8%] top-[55%] bg-orange-400/20 delay-700" />

      {phase === 'menu' && <MainMenu />}
      {phase === 'setup' && <GameSetup />}
      {phase === 'draft' && <DraftPage />}
      {phase === 'results' && <ResultsPage />}
      {phase === 'blind' && <BlindChallengePage />}
      {phase === 'settings' && <SettingsPage />}
    </div>
  );
}
