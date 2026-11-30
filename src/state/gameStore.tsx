import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  CognitiveDepth,
  CognitiveStageId,
  ConceptProgressRecord,
  QuestionAttemptOutcome,
  QuestionHistoryRecord,
  TrialAttemptSummary,
} from '../types/curriculum';
import { CONCEPT_MAP } from '../data/curriculumGraph';
import { soundEngine } from '../audio/soundEngine';
import {
  DEFAULT_PERSISTED_STATE,
  PersistedState,
  applySingleQuestionOutcome,
  applyTrialCompletion,
  createEmptyConceptRecord,
  migratePersistedState,
} from './assessmentModel';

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

const STORAGE_KEY = 'axioma_save_v1';

function loadInitialState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw);
    return migratePersistedState(parsed);
  } catch {
    return DEFAULT_PERSISTED_STATE;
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
  getConceptRecord: (id: string) => ConceptProgressRecord;
  getQuestionRecord: (id: string) => QuestionHistoryRecord | undefined;
  completeQuest: (questId: string, xpReward: number) => boolean;
  recordQuestionOutcome: (
    conceptId: string,
    outcome: QuestionAttemptOutcome
  ) => { xpAwarded: number; newlyIndependent: boolean };
  recordTrialCompletion: (
    conceptId: string,
    outcomes: QuestionAttemptOutcome[],
    options?: { questionAlreadyRecorded?: boolean }
  ) => TrialAttemptSummary;
  totalStars: number;
  masteredCount: number;
  independentCount: number;
  resetProgress: () => void;
}

const GameStoreContext = createContext<GameStoreContextValue | null>(null);

export const GameStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const stateRef = useRef<PersistedState>(state);
  stateRef.current = state;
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

  const getConceptRecord = useCallback(
    (id: string) => state.conceptRecords[id] ?? createEmptyConceptRecord(id),
    [state.conceptRecords]
  );

  const getQuestionRecord = useCallback(
    (id: string) => state.questionRecords[id],
    [state.questionRecords]
  );

  const isPrereqReady = useCallback(
    (id: string) => {
      const node = CONCEPT_MAP[id];
      if (!node) return false;
      if (node.prerequisites.length === 0 || STAGE_ENTRY_CONCEPTS.has(id)) return true;
      return node.prerequisites.every((pid) => {
        const stars = Math.max(
          state.starsByConcept[pid] ?? 0,
          state.conceptRecords[pid]?.practiceStars ?? 0
        );
        return stars >= 1;
      });
    },
    [state.starsByConcept, state.conceptRecords]
  );

  const isNodeUnlocked = useCallback(
    (id: string) => {
      if (state.explorerMode) return true;
      return isPrereqReady(id);
    },
    [state.explorerMode, isPrereqReady]
  );

  const completeQuest = useCallback((questId: string, xpReward: number) => {
    if (stateRef.current.completedQuests[questId]) return false;
    setState((prev) => {
      if (prev.completedQuests[questId]) return prev;
      return {
        ...prev,
        xp: prev.xp + xpReward,
        completedQuests: { ...prev.completedQuests, [questId]: true },
      };
    });
    return true;
  }, []);

  const recordQuestionOutcome = useCallback(
    (conceptId: string, outcome: QuestionAttemptOutcome) => {
      const preview = applySingleQuestionOutcome(stateRef.current, conceptId, outcome);
      setState((prev) => applySingleQuestionOutcome(prev, conceptId, outcome).nextState);
      return { xpAwarded: preview.xpAwarded, newlyIndependent: preview.newlyIndependent };
    },
    []
  );

  const recordTrialCompletion = useCallback(
    (
      conceptId: string,
      outcomes: QuestionAttemptOutcome[],
      options?: { questionAlreadyRecorded?: boolean }
    ) => {
      const now = Date.now();
      const preview = applyTrialCompletion(
        stateRef.current,
        conceptId,
        outcomes,
        now,
        options
      );
      setState((prev) => applyTrialCompletion(prev, conceptId, outcomes, now, options).nextState);
      return preview.summary;
    },
    []
  );

  const resetProgress = useCallback(() => {
    soundEngine.playClick();
    setState(DEFAULT_PERSISTED_STATE);
  }, []);

  const totalStars = useMemo(
    () => Object.values(state.starsByConcept).reduce((acc, v) => acc + v, 0),
    [state.starsByConcept]
  );

  const masteredCount = useMemo(
    () => Object.values(state.starsByConcept).filter((v) => v >= 1).length,
    [state.starsByConcept]
  );

  const independentCount = useMemo(
    () =>
      Object.values(state.conceptRecords).filter((r) => r.evidenceStatus === 'independent').length,
    [state.conceptRecords]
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
    getConceptRecord,
    getQuestionRecord,
    completeQuest,
    recordQuestionOutcome,
    recordTrialCompletion,
    totalStars,
    masteredCount,
    independentCount,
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
