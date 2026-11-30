import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CognitiveDepth, CognitiveStageId } from '../types/curriculum';
import { CONCEPT_MAP } from '../data/curriculumGraph';
import { soundEngine } from '../audio/soundEngine';

export interface ExplorerRank {
  title: string;
  minXp: number;
  badgeColor: string;
}

export const EXPLORER_RANKS: ExplorerRank[] = [
  { title: 'Stargazer', minXp: 0, badgeColor: '#94A3B8' },
  { title: 'Pattern Artisan', minXp: 250, badgeColor: '#F5B749' },
  { title: 'Field Geometer', minXp: 650, badgeColor: '#F27457' },
  { title: 'Ratio Alchemist', minXp: 1250, badgeColor: '#2DD4BF' },
  { title: 'Vector Navigator', minXp: 2100, badgeColor: '#38BDF8' },
  { title: 'Spire Architect', minXp: 3200, badgeColor: '#818CF8' },
  { title: 'Grand Mathematician', minXp: 4600, badgeColor: '#F472B6' },
];

export function getExplorerRank(xp: number): {
  current: ExplorerRank;
  next: ExplorerRank | null;
  progress: number;
} {
  let current = EXPLORER_RANKS[0];
  let next: ExplorerRank | null = EXPLORER_RANKS[1];
  for (let i = 0; i < EXPLORER_RANKS.length; i++) {
    if (xp >= EXPLORER_RANKS[i].minXp) {
      current = EXPLORER_RANKS[i];
      next = EXPLORER_RANKS[i + 1] ?? null;
    }
  }
  const progress = next
    ? Math.min(1, Math.max(0, (xp - current.minXp) / (next.minXp - current.minXp)))
    : 1;
  return { current, next, progress };
}

interface PersistedState {
  xp: number;
  starsByConcept: Record<string, number>;
  completedQuests: Record<string, boolean>;
  explorerMode: boolean;
  muted: boolean;
  cognitiveDepth: CognitiveDepth;
}

const STORAGE_KEY = 'axioma_save_v1';

const DEFAULT_STATE: PersistedState = {
  xp: 0,
  starsByConcept: {},
  completedQuests: {},
  explorerMode: true,
  muted: false,
  cognitiveDepth: 'visual',
};

function loadInitialState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      starsByConcept:
        parsed.starsByConcept && typeof parsed.starsByConcept === 'object'
          ? parsed.starsByConcept
          : {},
      completedQuests:
        parsed.completedQuests && typeof parsed.completedQuests === 'object'
          ? parsed.completedQuests
          : {},
      explorerMode: typeof parsed.explorerMode === 'boolean' ? parsed.explorerMode : true,
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : false,
      cognitiveDepth:
        parsed.cognitiveDepth === 'story' ||
        parsed.cognitiveDepth === 'visual' ||
        parsed.cognitiveDepth === 'formal'
          ? parsed.cognitiveDepth
          : 'visual',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export const STAGE_ENTRY_CONCEPTS = new Set<string>([
  'k-counting',
  'g3-multiplication-division',
  'g6-ratios-rates',
  'g8-slope-linear',
  'g10-trig-right-triangle',
  'g12-limits-continuity',
]);

interface GameStoreContextValue extends PersistedState {
  selectedStageFilter: CognitiveStageId | 'all';
  setSelectedStageFilter: (stage: CognitiveStageId | 'all') => void;
  setCognitiveDepth: (depth: CognitiveDepth) => void;
  toggleExplorerMode: () => void;
  toggleMuted: () => void;
  isNodeUnlocked: (id: string) => boolean;
  isPrereqReady: (id: string) => boolean;
  completeQuest: (questId: string, xpReward: number) => boolean;
  recordTrialResult: (conceptId: string, stars: number, xpEarned: number) => void;
  totalStars: number;
  masteredCount: number;
  resetProgress: () => void;
}

const GameStoreContext = createContext<GameStoreContextValue | null>(null);

export const GameStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [selectedStageFilter, setSelectedStageFilter] = useState<CognitiveStageId | 'all'>('all');

  useEffect(() => {
    soundEngine.setMuted(state.muted);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setCognitiveDepth = useCallback((cognitiveDepth: CognitiveDepth) => {
    setState((prev) => ({ ...prev, cognitiveDepth }));
  }, []);

  const toggleExplorerMode = useCallback(() => {
    soundEngine.playClick();
    setState((prev) => ({ ...prev, explorerMode: !prev.explorerMode }));
  }, []);

  const toggleMuted = useCallback(() => {
    setState((prev) => {
      const nextMuted = !prev.muted;
      soundEngine.setMuted(nextMuted);
      return { ...prev, muted: nextMuted };
    });
  }, []);

  const isPrereqReady = useCallback(
    (id: string) => {
      const node = CONCEPT_MAP[id];
      if (!node) return false;
      if (node.prerequisites.length === 0 || STAGE_ENTRY_CONCEPTS.has(id)) return true;
      return node.prerequisites.every((pid) => (state.starsByConcept[pid] ?? 0) >= 1);
    },
    [state.starsByConcept]
  );

  const isNodeUnlocked = useCallback(
    (id: string) => {
      if (state.explorerMode) return true;
      return isPrereqReady(id);
    },
    [state.explorerMode, isPrereqReady]
  );

  const completeQuest = useCallback((questId: string, xpReward: number) => {
    let newlyCompleted = false;
    setState((prev) => {
      if (prev.completedQuests[questId]) return prev;
      newlyCompleted = true;
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedQuests: { ...prev.completedQuests, [questId]: true },
      };
    });
    return newlyCompleted;
  }, []);

  const recordTrialResult = useCallback((conceptId: string, stars: number, xpEarned: number) => {
    setState((prev) => {
      const prevStars = prev.starsByConcept[conceptId] ?? 0;
      const bestStars = Math.max(prevStars, stars);
      const starBonus = bestStars > prevStars ? (bestStars - prevStars) * 60 : 0;
      return {
        ...prev,
        xp: prev.xp + xpEarned + starBonus,
        starsByConcept: {
          ...prev.starsByConcept,
          [conceptId]: bestStars,
        },
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    soundEngine.playClick();
    setState(DEFAULT_STATE);
  }, []);

  const totalStars = useMemo(
    () => Object.values(state.starsByConcept).reduce((acc, v) => acc + v, 0),
    [state.starsByConcept]
  );

  const masteredCount = useMemo(
    () => Object.values(state.starsByConcept).filter((v) => v >= 1).length,
    [state.starsByConcept]
  );

  const value: GameStoreContextValue = {
    ...state,
    selectedStageFilter,
    setSelectedStageFilter,
    setCognitiveDepth,
    toggleExplorerMode,
    toggleMuted,
    isNodeUnlocked,
    isPrereqReady,
    completeQuest,
    recordTrialResult,
    totalStars,
    masteredCount,
    resetProgress,
  };

  return <GameStoreContext.Provider value={value}>{children}</GameStoreContext.Provider>;
};

export function useGameStore() {
  const ctx = useContext(GameStoreContext);
  if (!ctx) {
    throw new Error('useGameStore must be used inside GameStoreProvider');
  }
  return ctx;
}
