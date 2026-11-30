import React from 'react';
import { Compass, Map, Orbit, ShieldCheck, Sparkles, Star, Unlock, Lock, Volume2, VolumeX } from 'lucide-react';
import { getExplorerRank, useGameStore } from '../../state/gameStore';
import { ALL_CONCEPTS } from '../../data/curriculumGraph';

interface TopHudProps {
  screen: 'portal' | 'atlas' | 'studio';
  atlasMode: '3d' | '2d';
  onChangeAtlasMode: (mode: '3d' | '2d') => void;
  onGoPortal: () => void;
  onGoAtlas: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  screen,
  atlasMode,
  onChangeAtlasMode,
  onGoPortal,
  onGoAtlas,
}) => {
  const { xp, totalStars, independentCount, explorerMode, toggleExplorerMode, muted, toggleMuted } = useGameStore();
  const rank = getExplorerRank(xp);
  const maxStars = ALL_CONCEPTS.length * 3;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070B14]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Emblem & Navigation */}
        <div className="flex items-center gap-3">
          <button
            onClick={screen === 'studio' ? onGoAtlas : onGoPortal}
            className="group flex items-center gap-2.5 rounded-xl px-2 py-1 text-left transition hover:bg-white/5"
            title={screen === 'studio' ? 'Back to Atlas' : 'Return to Title Portal'}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/25 via-sky-400/20 to-indigo-500/30 ring-1 ring-amber-300/40 transition group-hover:scale-105">
              <Compass className="h-5 w-5 text-amber-300" />
            </div>
            <div>
              <div className="font-display text-base font-bold tracking-wide text-white">
                AXIOMA
              </div>
              <div className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                K–12 Living Atlas
              </div>
            </div>
          </button>

          {screen === 'atlas' && (
            <div className="ml-2 flex items-center rounded-xl border border-slate-700/70 bg-slate-900/80 p-1">
              <button
                onClick={() => onChangeAtlasMode('3d')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  atlasMode === '3d'
                    ? 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Orbit className="h-3.5 w-3.5" />
                3D Orrery
              </button>
              <button
                onClick={() => onChangeAtlasMode('2d')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  atlasMode === '2d'
                    ? 'bg-sky-400/20 text-sky-200 ring-1 ring-sky-400/40'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Map className="h-3.5 w-3.5" />
                2D Dependency Map
              </button>
            </div>
          )}
        </div>

        {/* Right: Mode Toggle, Rank/XP, Stars, Sound */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            onClick={toggleExplorerMode}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              explorerMode
                ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                : 'border border-amber-400/35 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
            }`}
            title={
              explorerMode
                ? 'Free Roam: All 42 concepts & trials open'
                : 'Guided Path: Master prerequisites to unlock downstream trials'
            }
          >
            {explorerMode ? (
              <>
                <Unlock className="h-3.5 w-3.5" />
                Free Roam (All K–12)
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" />
                Guided Path
              </>
            )}
          </button>

          {/* Explorer Rank & XP */}
          <div className="hidden items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900/75 px-3 py-1.5 md:flex">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <div className="min-w-[115px]">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold text-slate-200">{rank.current.title}</span>
                <span className="font-mono text-amber-300">{xp} XP</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-sky-400 transition-all duration-500"
                  style={{ width: `${Math.round(rank.progress * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Practice Stars & Independent Evidence Count */}
          <div
            className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/75 px-3 py-1.5 text-xs font-semibold"
            title={`Practice Stars: ${totalStars} / ${maxStars}`}
          >
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-mono text-slate-100">{totalStars}</span>
            <span className="text-slate-500">/ {maxStars}</span>
          </div>

          <div
            className="hidden items-center gap-1.5 rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-200 sm:flex"
            title={`Concepts with verified Independent Evidence: ${independentCount} / ${ALL_CONCEPTS.length}`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-mono">{independentCount}</span>
            <span className="text-emerald-300/70">Indep.</span>
          </div>

          <button
            onClick={toggleMuted}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/75 text-slate-300 transition hover:border-slate-700 hover:text-white"
          >
            {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
