import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActiveQuestionAttempt,
  ActiveTrialSession,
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
  advanceActiveTrialIndex,
  applyHintExposure,
  applyQuestCompletion,
  applyQuestionSubmission,
  applySingleQuestionOutcome,
  applyTrialCompletion,
  createEmptyConceptRecord,
  migratePersistedState,
  reconcileCrossTabState,
  startNewTrialAttempt as resetTrialAttemptState,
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

function readDiskState(): PersistedState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return migratePersistedState(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeDiskState(next: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

function loadInitialState(): PersistedState {
  return readDiskState() ?? DEFAULT_PERSISTED_STATE;
}

export const STAGE_ENTRY_CONCEPTS = new Set<string>([
  'k-counting',
  'g3-multiplication-division',
  'g6-ratios-rates',
  'g8-slope-linear',
  'g10-trig-right-triangle',
  'g12-limits-continuity',
]);

export interface HintExposureParams {
  conceptId: string;
  challengeId: string;
  hintLevel: 1 | 2;
  currentIndex: number;
  isTransfer?: boolean;
  trialAttemptId?: string;
  questionAttemptId?: string;
}

export interface SubmissionAttemptParams {
  conceptId: string;
  challengeId: string;
  submittedValue: string;
  isCorrect: boolean;
  isTransfer: boolean;
  currentIndex: number;
  feedbackMsg?: string;
  selectedOptionIndex?: number;
  trialAttemptId?: string;
  questionAttemptId?: string;
}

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
  recordHintExposure: (params: HintExposureParams) => {
    attempt: ActiveQuestionAttempt;
    trial: ActiveTrialSession;
  };
  recordSubmissionAttempt: (params: SubmissionAttemptParams) => {
    attempt: ActiveQuestionAttempt;
    outcome: QuestionAttemptOutcome | null;
    xpAwarded: number;
    newlyIndependent: boolean;
  };
  advanceTrialStep: (conceptId: string, nextIndex: number) => void;
  startNewTrialAttempt: (conceptId: string) => void;
  recordQuestionOutcome: (
    conceptId: string,
    outcome: QuestionAttemptOutcome
  ) => { xpAwarded: number; newlyIndependent: boolean };
  recordTrialCompletion: (
    conceptId: string,
    outcomes: QuestionAttemptOutcome[],
    options?: { questionAlreadyRecorded?: boolean; trialAttemptId?: string }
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
  }, [state.muted]);

  // Synchronously reconcile against the latest localStorage snapshot before writing
  const commitTransition = useCallback(
    <R,>(updater: (latest: PersistedState) => { nextState: PersistedState; result: R }): R => {
      const disk = readDiskState();
      const latest = disk ? reconcileCrossTabState(disk, stateRef.current) : stateRef.current;
      const { nextState, result } = updater(latest);
      if (nextState !== latest || !disk) {
        writeDiskState(nextState);
      }
      stateRef.current = nextState;
      setState(nextState);
      return result;
    },
    []
  );

  // Cross-tab synchronization on storage events, tab focus, and visibility return
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const syncFromDisk = () => {
      const disk = readDiskState();
      if (!disk) {
        if (
          stateRef.current.xp !== 0 ||
          Object.keys(stateRef.current.activeAttemptsByQuestion).length > 0 ||
          Object.keys(stateRef.current.questionRecords).length > 0
        ) {
          stateRef.current = DEFAULT_PERSISTED_STATE;
          setState(DEFAULT_PERSISTED_STATE);
        }
        return;
      }
      const merged = reconcileCrossTabState(stateRef.current, disk);
      stateRef.current = merged;
      setState(merged);
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key !== null && e.key !== STORAGE_KEY) return;
      if (e.newValue === null) {
        stateRef.current = DEFAULT_PERSISTED_STATE;
        setState(DEFAULT_PERSISTED_STATE);
        return;
      }
      try {
        const parsed = migratePersistedState(JSON.parse(e.newValue));
        const merged = reconcileCrossTabState(stateRef.current, parsed);
        stateRef.current = merged;
        setState(merged);
      } catch {
        syncFromDisk();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncFromDisk();
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', syncFromDisk);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', syncFromDisk);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const setCognitiveDepth = useCallback(
    (cognitiveDepth: CognitiveDepth) => {
      commitTransition((latest) => ({
        nextState: { ...latest, cognitiveDepth },
        result: undefined,
      }));
    },
    [commitTransition]
  );

  const toggleExplorerMode = useCallback(() => {
    soundEngine.playClick();
    commitTransition((latest) => ({
      nextState: { ...latest, explorerMode: !latest.explorerMode },
      result: undefined,
    }));
  }, [commitTransition]);

  const toggleMuted = useCallback(() => {
    commitTransition((latest) => {
      const muted = !latest.muted;
      soundEngine.setMuted(muted);
      return {
        nextState: { ...latest, muted },
        result: undefined,
      };
    });
  }, [commitTransition]);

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

  const completeQuest = useCallback(
    (questId: string, xpReward: number) =>
      commitTransition((latest) => {
        const { nextState, newlyCompleted } = applyQuestCompletion(latest, questId, xpReward);
        return { nextState, result: newlyCompleted };
      }),
    [commitTransition]
  );

  const recordHintExposure = useCallback(
    (params: HintExposureParams) =>
      commitTransition((latest) => {
        const { nextState, attempt, trial } = applyHintExposure(latest, params, Date.now());
        return { nextState, result: { attempt, trial } };
      }),
    [commitTransition]
  );

  const recordSubmissionAttempt = useCallback(
    (params: SubmissionAttemptParams) =>
      commitTransition((latest) => {
        const { nextState, attempt, outcome, xpAwarded, newlyIndependent } =
          applyQuestionSubmission(latest, params, Date.now());
        return {
          nextState,
          result: { attempt, outcome, xpAwarded, newlyIndependent },
        };
      }),
    [commitTransition]
  );

  const advanceTrialStep = useCallback(
    (conceptId: string, nextIndex: number) => {
      commitTransition((latest) => ({
        nextState: advanceActiveTrialIndex(latest, conceptId, nextIndex, Date.now()),
        result: undefined,
      }));
    },
    [commitTransition]
  );

  const startNewTrialAttempt = useCallback(
    (conceptId: string) => {
      commitTransition((latest) => ({
        nextState: resetTrialAttemptState(latest, conceptId, Date.now()),
        result: undefined,
      }));
    },
    [commitTransition]
  );

  const recordQuestionOutcome = useCallback(
    (conceptId: string, outcome: QuestionAttemptOutcome) =>
      commitTransition((latest) => {
        const { nextState, xpAwarded, newlyIndependent } = applySingleQuestionOutcome(
          latest,
          conceptId,
          outcome,
          Date.now()
        );
        return { nextState, result: { xpAwarded, newlyIndependent } };
      }),
    [commitTransition]
  );

  const recordTrialCompletion = useCallback(
    (
      conceptId: string,
      outcomes: QuestionAttemptOutcome[],
      options?: { questionAlreadyRecorded?: boolean; trialAttemptId?: string }
    ) =>
      commitTransition((latest) => {
        const { nextState, summary } = applyTrialCompletion(
          latest,
          conceptId,
          outcomes,
          Date.now(),
          options
        );
        return { nextState, result: summary };
      }),
    [commitTransition]
  );

  const resetProgress = useCallback(() => {
    soundEngine.playClick();
    writeDiskState(DEFAULT_PERSISTED_STATE);
    stateRef.current = DEFAULT_PERSISTED_STATE;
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
    recordHintExposure,
    recordSubmissionAttempt,
    advanceTrialStep,
    startNewTrialAttempt,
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
