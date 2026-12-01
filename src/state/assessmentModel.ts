import {
  ActiveQuestionAttempt,
  ActiveTrialSession,
  Challenge,
  CognitiveDepth,
  ConceptProgressRecord,
  EvidenceStatus,
  NumericMisconceptionRule,
  QuestionAttemptOutcome,
  QuestionEvidenceStatus,
  QuestionHistoryRecord,
  TrialAttemptSummary,
  TrialXpBreakdown,
} from '../types/curriculum';

export const REWARD_POLICY = {
  FIRST_COMPLETION_XP: 80,
  STAR_TIER_UPGRADE_XP: 30,
  INDEPENDENT_EVIDENCE_XP: 60,
  REPEAT_IDENTICAL_XP: 0,
} as const;

export interface PersistedState {
  schemaVersion: number;
  xp: number;
  legacyBaselineXp: number;
  xpLedger: Record<string, number>;
  starsByConcept: Record<string, number>;
  completedQuests: Record<string, boolean>;
  explorerMode: boolean;
  muted: boolean;
  cognitiveDepth: CognitiveDepth;
  conceptRecords: Record<string, ConceptProgressRecord>;
  questionRecords: Record<string, QuestionHistoryRecord>;
  activeAttemptsByQuestion: Record<string, ActiveQuestionAttempt>;
  activeTrialsByConcept: Record<string, ActiveTrialSession>;
  trialResetTimestamps: Record<string, number>;
  creditedTrialAttemptIds: Record<string, boolean>;
}

export const DEFAULT_PERSISTED_STATE: PersistedState = {
  schemaVersion: 3,
  xp: 0,
  legacyBaselineXp: 0,
  xpLedger: {},
  starsByConcept: {},
  completedQuests: {},
  explorerMode: true,
  muted: false,
  cognitiveDepth: 'visual',
  conceptRecords: {},
  questionRecords: {},
  activeAttemptsByQuestion: {},
  activeTrialsByConcept: {},
  trialResetTimestamps: {},
  creditedTrialAttemptIds: {},
};

let attemptCounter = 0;

export function createAttemptId(prefix: string): string {
  attemptCounter += 1;
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${attemptCounter}-${rand}`;
}

export function getAttemptKey(conceptId: string, challengeId: string): string {
  return `${conceptId}::${challengeId}`;
}

export function computeTotalXp(legacyBaselineXp: number, xpLedger: Record<string, number>): number {
  let ledgerTotal = 0;
  for (const amount of Object.values(xpLedger)) {
    if (typeof amount === 'number' && Number.isFinite(amount) && amount > 0) {
      ledgerTotal += amount;
    }
  }
  return Math.max(0, legacyBaselineXp) + ledgerTotal;
}

export function createEmptyConceptRecord(conceptId: string): ConceptProgressRecord {
  return {
    conceptId,
    practiceStars: 0,
    evidenceStatus: 'none',
    firstCompletionAwarded: false,
    independentBonusAwarded: false,
    assistedCompletions: 0,
    unaidedCompletions: 0,
    legacyMigrated: false,
    transferPassedIds: [],
  };
}

/**
 * Practice stars measure completion quality while strictly preventing hinted
 * or corrected attempts from appearing as unassisted 3-star mastery.
 */
export function computePracticeStars(wrongSubmissions: number, hintedCount: number): number {
  if (wrongSubmissions === 0 && hintedCount === 0) return 3;
  if ((wrongSubmissions === 0 && hintedCount > 0) || wrongSubmissions <= 2) return 2;
  return 1;
}

/**
 * A single question yields independent evidence only when solved on the very first
 * submission without any hints and without having been previously seen.
 */
export function evaluateQuestionOutcome(params: {
  challengeId: string;
  attemptId?: string;
  alreadySeenBeforeAttempt: boolean;
  hintUsed: boolean;
  hintsUsedCount: number;
  firstSubmissionCorrect: boolean;
  firstSubmittedValue: string;
  wrongSubmissions: number;
  solved: boolean;
  isTransfer?: boolean;
}): QuestionAttemptOutcome {
  const {
    challengeId,
    attemptId,
    alreadySeenBeforeAttempt,
    hintUsed,
    hintsUsedCount,
    firstSubmissionCorrect,
    firstSubmittedValue,
    wrongSubmissions,
    solved,
    isTransfer,
  } = params;

  const outcome: QuestionEvidenceStatus =
    solved && firstSubmissionCorrect && !hintUsed && !alreadySeenBeforeAttempt && wrongSubmissions === 0
      ? 'independent'
      : 'practice';

  return {
    challengeId,
    ...(attemptId ? { attemptId } : {}),
    alreadySeenBeforeAttempt,
    hintUsed,
    hintsUsedCount,
    firstSubmissionCorrect,
    firstSubmittedValue,
    wrongSubmissions,
    solved,
    isTransfer,
    outcome,
  };
}

/**
 * Evaluates a numeric-input or interactive-target submission against its target
 * and optional misconception rules (e.g., additive scaling vs. multiplicative scaling).
 */
export function evaluateNumericOrTargetResponse(
  challenge: Extract<Challenge, { type: 'numeric-input' | 'interactive-target' }>,
  rawValue: number | string,
  options?: { isTransfer?: boolean }
): {
  isCorrect: boolean;
  parsedValue: number;
  misconceptionKind?: NumericMisconceptionRule['kind'];
  feedback: string;
} {
  const isNumeric = challenge.type === 'numeric-input';
  const cleaned = typeof rawValue === 'string' ? rawValue.trim().replace(/,/g, '') : String(rawValue);
  const parsed = typeof rawValue === 'number' ? rawValue : Number(cleaned);
  const validNumber = cleaned !== '' && Number.isFinite(parsed);
  const expected = isNumeric ? challenge.answer : challenge.target;
  const tol = isNumeric ? (challenge.tolerance ?? 0.01) : challenge.tolerance;

  const isCorrect = validNumber && Math.abs(parsed - expected) <= tol;
  if (isCorrect) {
    return {
      isCorrect: true,
      parsedValue: parsed,
      feedback: challenge.explanation,
    };
  }

  if (validNumber && challenge.misconceptions) {
    const matched = challenge.misconceptions.find(
      (rule) => Math.abs(parsed - rule.value) <= (rule.tolerance ?? 0.01)
    );
    if (matched) {
      return {
        isCorrect: false,
        parsedValue: parsed,
        misconceptionKind: matched.kind,
        feedback: matched.feedback,
      };
    }
  }

  if (challenge.wrongFeedback) {
    return {
      isCorrect: false,
      parsedValue: parsed,
      feedback: challenge.wrongFeedback,
    };
  }

  if (isNumeric) {
    return {
      isCorrect: false,
      parsedValue: parsed,
      feedback: options?.isTransfer
        ? 'Not quite! Check your scaling factor and try again.'
        : 'Not quite! Check your steps or reveal a Hint below.',
    };
  }

  const dir = parsed < expected ? 'higher' : 'lower';
  return {
    isCorrect: false,
    parsedValue: parsed,
    feedback: `Close! Try aiming slightly ${dir} toward the target.`,
  };
}

function upgradeEvidenceStatus(prev: EvidenceStatus, next: EvidenceStatus): EvidenceStatus {
  const rank: Record<EvidenceStatus, number> = {
    none: 0,
    legacy_practice: 1,
    practice: 2,
    independent: 3,
  };
  return rank[next] >= rank[prev] ? next : prev;
}

function mergeQuestionRecord(
  prev: QuestionHistoryRecord | undefined,
  outcome: QuestionAttemptOutcome,
  now: number
): QuestionHistoryRecord {
  const sameAttempt =
    Boolean(outcome.attemptId) && Boolean(prev?.lastAttemptId) && prev?.lastAttemptId === outcome.attemptId;
  const seenCount = sameAttempt ? Math.max(prev?.seenCount ?? 1, 1) : (prev?.seenCount ?? 0) + 1;
  const everHinted = (prev?.everHinted ?? false) || outcome.hintUsed;
  const everWrongSubmission =
    (prev?.everWrongSubmission ?? false) || outcome.wrongSubmissions > 0 || !outcome.firstSubmissionCorrect;
  const priorIndependent = prev?.status === 'independent';
  const nextStatus: QuestionEvidenceStatus =
    priorIndependent || outcome.outcome === 'independent' ? 'independent' : 'practice';
  const prevSubmitted = Boolean(prev?.hasSubmitted);

  return {
    challengeId: outcome.challengeId,
    seenCount,
    firstSubmissionCorrect: prevSubmitted ? prev!.firstSubmissionCorrect : outcome.firstSubmissionCorrect,
    lastFirstSubmissionCorrect: outcome.firstSubmissionCorrect,
    everHinted,
    everWrongSubmission,
    hasSubmitted: true,
    firstSubmittedValue: prev?.firstSubmittedValue ?? outcome.firstSubmittedValue,
    firstSubmittedAt: prev?.firstSubmittedAt ?? now,
    hintExposedAt: prev?.hintExposedAt ?? (outcome.hintUsed ? now : undefined),
    firstAttemptId: prev?.firstAttemptId ?? outcome.attemptId,
    lastAttemptId: outcome.attemptId ?? prev?.lastAttemptId,
    status: nextStatus,
    independentRecordedAt:
      prev?.independentRecordedAt ?? (nextStatus === 'independent' ? now : undefined),
  };
}

/**
 * Idempotently completes a Lab Discovery Quest and credits its XP via the ledger.
 */
export function applyQuestCompletion(
  state: PersistedState,
  questId: string,
  xpReward: number
): { nextState: PersistedState; newlyCompleted: boolean } {
  const ledgerKey = `quest:${questId}`;
  if (state.completedQuests[questId] && ledgerKey in state.xpLedger) {
    return { nextState: state, newlyCompleted: false };
  }

  const alreadyRecorded = Boolean(state.completedQuests[questId]);
  const nextLedger =
    alreadyRecorded || ledgerKey in state.xpLedger
      ? state.xpLedger
      : { ...state.xpLedger, [ledgerKey]: Math.max(0, xpReward) };

  return {
    nextState: {
      ...state,
      xpLedger: nextLedger,
      xp: computeTotalXp(state.legacyBaselineXp, nextLedger),
      completedQuests: { ...state.completedQuests, [questId]: true },
    },
    newlyCompleted: !alreadyRecorded,
  };
}

/**
 * Ensures an active trial session exists for a concept when the learner actively starts
 * interacting with a challenge (hint request or submission). Never called on passive reading.
 */
function ensureActiveTrialSession(
  state: PersistedState,
  conceptId: string,
  currentIndex: number,
  now: number,
  preferredAttemptId?: string
): ActiveTrialSession {
  const existing = state.activeTrialsByConcept[conceptId];
  const resetTs = state.trialResetTimestamps[conceptId] ?? 0;
  const monotonicNow = Math.max(now, resetTs + 1);

  if (existing && !existing.finished && existing.startedAt > resetTs) {
    return {
      ...existing,
      currentIndex,
      updatedAt: monotonicNow,
    };
  }

  return {
    attemptId: preferredAttemptId ?? createAttemptId('trial'),
    conceptId,
    startedAt: monotonicNow,
    updatedAt: monotonicNow,
    currentIndex,
    outcomes: {},
    finished: false,
  };
}

/**
 * Synchronously records hint exposure as soon as the learner reveals a hint.
 * Persisting this immediately guarantees tab switches, reloads, and second browser tabs
 * cannot erase hint usage before submission.
 */
export function applyHintExposure(
  state: PersistedState,
  params: {
    conceptId: string;
    challengeId: string;
    hintLevel: 1 | 2;
    currentIndex: number;
    isTransfer?: boolean;
    trialAttemptId?: string;
    questionAttemptId?: string;
  },
  now = Date.now()
): { nextState: PersistedState; attempt: ActiveQuestionAttempt; trial: ActiveTrialSession } {
  const { conceptId, challengeId, hintLevel, currentIndex, isTransfer = false } = params;
  const resetTs = state.trialResetTimestamps[conceptId] ?? 0;
  const monotonicNow = Math.max(now, resetTs + 1);
  const trial = ensureActiveTrialSession(state, conceptId, currentIndex, monotonicNow, params.trialAttemptId);
  const key = getAttemptKey(conceptId, challengeId);
  const prevAttempt = state.activeAttemptsByQuestion[key];
  const prevQ = state.questionRecords[challengeId];

  const reuseExistingAttempt =
    prevAttempt && !prevAttempt.solved && prevAttempt.startedAt > resetTs;

  const attemptId = reuseExistingAttempt
    ? prevAttempt.attemptId
    : params.questionAttemptId ?? createAttemptId('q');

  const alreadySeenBeforeAttempt = reuseExistingAttempt
    ? prevAttempt.alreadySeenBeforeAttempt
    : (prevQ?.seenCount ?? 0) > 0 && prevQ?.lastAttemptId !== attemptId;

  const nextHintLevel = Math.max(reuseExistingAttempt ? prevAttempt.hintLevelExposed : 0, hintLevel) as
    | 0
    | 1
    | 2;

  const nextAttempt: ActiveQuestionAttempt = {
    attemptId,
    trialAttemptId: reuseExistingAttempt ? prevAttempt.trialAttemptId : trial.attemptId,
    conceptId,
    challengeId,
    isTransfer,
    startedAt: reuseExistingAttempt ? prevAttempt.startedAt : monotonicNow,
    updatedAt: monotonicNow,
    hintLevelExposed: nextHintLevel,
    hintExposedAt: (reuseExistingAttempt ? prevAttempt.hintExposedAt : undefined) ?? monotonicNow,
    firstSubmittedValue: reuseExistingAttempt ? prevAttempt.firstSubmittedValue : undefined,
    firstSubmissionCorrect: reuseExistingAttempt ? prevAttempt.firstSubmissionCorrect : undefined,
    firstSubmittedAt: reuseExistingAttempt ? prevAttempt.firstSubmittedAt : undefined,
    wrongSubmissions: reuseExistingAttempt ? prevAttempt.wrongSubmissions : 0,
    solved: false,
    alreadySeenBeforeAttempt,
    selectedOptionIndex: reuseExistingAttempt ? prevAttempt.selectedOptionIndex : undefined,
    lastFeedback: reuseExistingAttempt ? prevAttempt.lastFeedback : undefined,
  };

  const countNewAttempt = !prevQ || prevQ.lastAttemptId !== attemptId;
  const nextQuestionRecord: QuestionHistoryRecord = {
    challengeId,
    seenCount: countNewAttempt ? (prevQ?.seenCount ?? 0) + 1 : prevQ.seenCount,
    firstSubmissionCorrect: prevQ?.hasSubmitted ? prevQ.firstSubmissionCorrect : false,
    lastFirstSubmissionCorrect: prevQ?.lastFirstSubmissionCorrect ?? false,
    everHinted: true,
    everWrongSubmission: prevQ?.everWrongSubmission ?? false,
    hasSubmitted: prevQ?.hasSubmitted ?? false,
    firstSubmittedValue: prevQ?.firstSubmittedValue,
    firstSubmittedAt: prevQ?.firstSubmittedAt,
    hintExposedAt: prevQ?.hintExposedAt ?? monotonicNow,
    firstAttemptId: prevQ?.firstAttemptId ?? attemptId,
    lastAttemptId: attemptId,
    status: prevQ?.status === 'independent' ? 'independent' : 'practice',
    independentRecordedAt: prevQ?.independentRecordedAt,
  };

  return {
    nextState: {
      ...state,
      questionRecords: {
        ...state.questionRecords,
        [challengeId]: nextQuestionRecord,
      },
      activeAttemptsByQuestion: {
        ...state.activeAttemptsByQuestion,
        [key]: nextAttempt,
      },
      activeTrialsByConcept: isTransfer
        ? state.activeTrialsByConcept
        : {
            ...state.activeTrialsByConcept,
            [conceptId]: trial,
          },
    },
    attempt: nextAttempt,
    trial,
  };
}

/**
 * Synchronously persists any answer submission (both wrong and right) as soon as it occurs.
 * Authoritatively derives first-try status, hint exposure, and cross-tab prior attempts from
 * persisted telemetry rather than trusting transient component state.
 */
export function applyQuestionSubmission(
  state: PersistedState,
  params: {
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
  },
  now = Date.now()
): {
  nextState: PersistedState;
  attempt: ActiveQuestionAttempt;
  outcome: QuestionAttemptOutcome | null;
  xpAwarded: number;
  newlyIndependent: boolean;
} {
  const { conceptId, challengeId, submittedValue, isCorrect, isTransfer, currentIndex } = params;
  const resetTs = state.trialResetTimestamps[conceptId] ?? 0;
  const monotonicNow = Math.max(now, resetTs + 1);
  const key = getAttemptKey(conceptId, challengeId);
  const existingAttempt = state.activeAttemptsByQuestion[key];
  const validExisting = existingAttempt && existingAttempt.startedAt > resetTs ? existingAttempt : undefined;

  // Idempotent guard against duplicate / simultaneous submission on an already-solved item
  if (validExisting?.solved && validExisting.outcome) {
    return {
      nextState: state,
      attempt: validExisting,
      outcome: validExisting.outcome,
      xpAwarded: 0,
      newlyIndependent: false,
    };
  }

  const trial = isTransfer
    ? state.activeTrialsByConcept[conceptId]
    : ensureActiveTrialSession(state, conceptId, currentIndex, monotonicNow, params.trialAttemptId);

  const attemptId = validExisting?.attemptId ?? params.questionAttemptId ?? createAttemptId('q');
  const prevQ = state.questionRecords[challengeId];

  const isFirstSubmission = validExisting?.firstSubmittedValue === undefined;
  const firstSubmittedValue = isFirstSubmission ? submittedValue : validExisting!.firstSubmittedValue!;
  const firstSubmissionCorrect = isFirstSubmission
    ? isCorrect
    : Boolean(validExisting!.firstSubmissionCorrect);
  const firstSubmittedAt = validExisting?.firstSubmittedAt ?? monotonicNow;
  const wrongSubmissions = (validExisting?.wrongSubmissions ?? 0) + (isCorrect ? 0 : 1);

  const hintLevelExposed = validExisting?.hintLevelExposed ?? 0;
  const hintUsed = isTransfer ? false : hintLevelExposed > 0;
  const alreadySeenBeforeAttempt = validExisting
    ? validExisting.alreadySeenBeforeAttempt
    : (prevQ?.seenCount ?? 0) > 0 && prevQ?.lastAttemptId !== attemptId;

  const outcome = isCorrect
    ? evaluateQuestionOutcome({
        challengeId,
        attemptId,
        alreadySeenBeforeAttempt,
        hintUsed,
        hintsUsedCount: hintUsed ? hintLevelExposed : 0,
        firstSubmissionCorrect,
        firstSubmittedValue,
        wrongSubmissions,
        solved: true,
        isTransfer,
      })
    : null;

  const nextAttempt: ActiveQuestionAttempt = {
    attemptId,
    trialAttemptId: validExisting?.trialAttemptId ?? trial?.attemptId ?? params.trialAttemptId ?? attemptId,
    conceptId,
    challengeId,
    isTransfer,
    startedAt: validExisting?.startedAt ?? monotonicNow,
    updatedAt: monotonicNow,
    hintLevelExposed,
    hintExposedAt: validExisting?.hintExposedAt,
    firstSubmittedValue,
    firstSubmissionCorrect,
    firstSubmittedAt,
    wrongSubmissions,
    solved: isCorrect,
    solvedAt: isCorrect ? monotonicNow : undefined,
    outcome: outcome ?? validExisting?.outcome,
    alreadySeenBeforeAttempt,
    selectedOptionIndex:
      params.selectedOptionIndex !== undefined
        ? params.selectedOptionIndex
        : validExisting?.selectedOptionIndex,
    lastFeedback: params.feedbackMsg ? { ok: isCorrect, msg: params.feedbackMsg } : validExisting?.lastFeedback,
  };

  const countNewAttempt = !prevQ || prevQ.lastAttemptId !== attemptId;
  const nextSeenCount = countNewAttempt ? (prevQ?.seenCount ?? 0) + 1 : prevQ!.seenCount;
  const prevSubmitted = Boolean(prevQ?.hasSubmitted);
  const resolvedFirstCorrect = prevSubmitted ? prevQ!.firstSubmissionCorrect : firstSubmissionCorrect;
  const nextQuestionStatus: QuestionEvidenceStatus =
    prevQ?.status === 'independent' || outcome?.outcome === 'independent' ? 'independent' : 'practice';

  const nextQuestionRecord: QuestionHistoryRecord = {
    challengeId,
    seenCount: nextSeenCount,
    firstSubmissionCorrect: resolvedFirstCorrect,
    lastFirstSubmissionCorrect: firstSubmissionCorrect,
    everHinted: (prevQ?.everHinted ?? false) || hintUsed,
    everWrongSubmission: (prevQ?.everWrongSubmission ?? false) || wrongSubmissions > 0 || !firstSubmissionCorrect,
    hasSubmitted: true,
    firstSubmittedValue: prevQ?.firstSubmittedValue ?? firstSubmittedValue,
    firstSubmittedAt: prevQ?.firstSubmittedAt ?? firstSubmittedAt,
    hintExposedAt: prevQ?.hintExposedAt ?? validExisting?.hintExposedAt,
    firstAttemptId: prevQ?.firstAttemptId ?? attemptId,
    lastAttemptId: attemptId,
    status: nextQuestionStatus,
    independentRecordedAt:
      prevQ?.independentRecordedAt ?? (nextQuestionStatus === 'independent' ? monotonicNow : undefined),
  };

  const prevConcept = state.conceptRecords[conceptId] ?? createEmptyConceptRecord(conceptId);
  let nextConceptStatus = prevConcept.evidenceStatus;
  let independentBonusAwarded = prevConcept.independentBonusAwarded;
  let transferPassedIds = prevConcept.transferPassedIds;
  let xpAwarded = 0;
  let newlyIndependent = false;
  let nextLedger = state.xpLedger;

  if (isCorrect && outcome) {
    if (isTransfer && outcome.outcome === 'independent') {
      if (!transferPassedIds.includes(challengeId)) {
        transferPassedIds = [...transferPassedIds, challengeId];
      }
      if (nextConceptStatus !== 'independent') {
        nextConceptStatus = 'independent';
        newlyIndependent = true;
      }
      const indKey = `trial:independent:${conceptId}`;
      if (!independentBonusAwarded && !(indKey in nextLedger)) {
        independentBonusAwarded = true;
        xpAwarded = REWARD_POLICY.INDEPENDENT_EVIDENCE_XP;
        nextLedger = { ...nextLedger, [indKey]: REWARD_POLICY.INDEPENDENT_EVIDENCE_XP };
      }
    } else if (nextConceptStatus === 'none') {
      nextConceptStatus = 'practice';
    }
  } else if (!isCorrect && nextConceptStatus === 'none') {
    // Recording a wrong answer marks only the item's questionRecord & activeAttempt;
    // concept evidence remains 'none' until an item/trial completes, or 'practice' if already started.
    nextConceptStatus = prevConcept.evidenceStatus;
  }

  const nextConceptRecord: ConceptProgressRecord = {
    ...prevConcept,
    evidenceStatus: nextConceptStatus,
    independentBonusAwarded,
    transferPassedIds,
  };

  const nextTrials = { ...state.activeTrialsByConcept };
  if (!isTransfer && trial) {
    nextTrials[conceptId] = {
      ...trial,
      updatedAt: monotonicNow,
      outcomes: outcome
        ? {
            ...trial.outcomes,
            [challengeId]: outcome,
          }
        : trial.outcomes,
    };
  }

  return {
    nextState: {
      ...state,
      xpLedger: nextLedger,
      xp: computeTotalXp(state.legacyBaselineXp, nextLedger),
      questionRecords: {
        ...state.questionRecords,
        [challengeId]: nextQuestionRecord,
      },
      conceptRecords: {
        ...state.conceptRecords,
        [conceptId]: nextConceptRecord,
      },
      activeAttemptsByQuestion: {
        ...state.activeAttemptsByQuestion,
        [key]: nextAttempt,
      },
      activeTrialsByConcept: nextTrials,
    },
    attempt: nextAttempt,
    outcome,
    xpAwarded,
    newlyIndependent,
  };
}

/**
 * Updates the active trial's challenge index only if an active trial has already been started.
 * Passive question browsing or Tab navigation without hint/submission never creates state.
 */
export function advanceActiveTrialIndex(
  state: PersistedState,
  conceptId: string,
  nextIndex: number,
  now = Date.now()
): PersistedState {
  const existing = state.activeTrialsByConcept[conceptId];
  const resetTs = state.trialResetTimestamps[conceptId] ?? 0;
  if (!existing || existing.finished || existing.startedAt <= resetTs) {
    return state;
  }
  return {
    ...state,
    activeTrialsByConcept: {
      ...state.activeTrialsByConcept,
      [conceptId]: {
        ...existing,
        currentIndex: nextIndex,
        updatedAt: Math.max(now, resetTs + 1),
      },
    },
  };
}

/**
 * Starts a clean replay trial session for a concept without erasing prior question history,
 * XP, stars, or evidence status.
 */
export function startNewTrialAttempt(
  state: PersistedState,
  conceptId: string,
  now = Date.now()
): PersistedState {
  const resetTs = Math.max(now, (state.trialResetTimestamps[conceptId] ?? 0) + 1);
  const nextAttempts: Record<string, ActiveQuestionAttempt> = {};
  const prefix = `${conceptId}::`;
  for (const [k, v] of Object.entries(state.activeAttemptsByQuestion)) {
    if (!k.startsWith(prefix)) {
      nextAttempts[k] = v;
    }
  }
  const nextTrials = { ...state.activeTrialsByConcept };
  delete nextTrials[conceptId];

  return {
    ...state,
    activeAttemptsByQuestion: nextAttempts,
    activeTrialsByConcept: nextTrials,
    trialResetTimestamps: {
      ...state.trialResetTimestamps,
      [conceptId]: resetTs,
    },
  };
}

/**
 * Records an individual solved question (or transfer check) immediately.
 * If a fresh unseen transfer question is solved unaided on the first attempt,
 * concept-level independent evidence is unlocked and its one-time bonus awarded once.
 */
export function applySingleQuestionOutcome(
  state: PersistedState,
  conceptId: string,
  outcome: QuestionAttemptOutcome,
  now = Date.now()
): { nextState: PersistedState; xpAwarded: number; newlyIndependent: boolean } {
  const prevQ = state.questionRecords[outcome.challengeId];
  const nextQ = mergeQuestionRecord(prevQ, outcome, now);

  const prevConcept = state.conceptRecords[conceptId] ?? createEmptyConceptRecord(conceptId);
  let nextStatus = prevConcept.evidenceStatus;
  let independentBonusAwarded = prevConcept.independentBonusAwarded;
  let transferPassedIds = prevConcept.transferPassedIds;
  let xpAwarded = 0;
  let newlyIndependent = false;
  let nextLedger = state.xpLedger;

  if (outcome.solved) {
    if (outcome.isTransfer && outcome.outcome === 'independent') {
      if (!transferPassedIds.includes(outcome.challengeId)) {
        transferPassedIds = [...transferPassedIds, outcome.challengeId];
      }
      if (nextStatus !== 'independent') {
        nextStatus = 'independent';
        newlyIndependent = true;
      }
      const indKey = `trial:independent:${conceptId}`;
      if (!independentBonusAwarded && !(indKey in nextLedger)) {
        independentBonusAwarded = true;
        xpAwarded = REWARD_POLICY.INDEPENDENT_EVIDENCE_XP;
        nextLedger = { ...nextLedger, [indKey]: REWARD_POLICY.INDEPENDENT_EVIDENCE_XP };
      }
    } else if (nextStatus === 'none') {
      nextStatus = 'practice';
    }
  }

  const nextConcept: ConceptProgressRecord = {
    ...prevConcept,
    evidenceStatus: nextStatus,
    independentBonusAwarded,
    transferPassedIds,
  };

  return {
    nextState: {
      ...state,
      xpLedger: nextLedger,
      xp: computeTotalXp(state.legacyBaselineXp, nextLedger),
      questionRecords: {
        ...state.questionRecords,
        [outcome.challengeId]: nextQ,
      },
      conceptRecords: {
        ...state.conceptRecords,
        [conceptId]: nextConcept,
      },
    },
    xpAwarded,
    newlyIndependent,
  };
}

function mergeConservativeOutcome(
  a: QuestionAttemptOutcome,
  b: QuestionAttemptOutcome
): QuestionAttemptOutcome {
  const hintUsed = a.hintUsed || b.hintUsed;
  const hintsUsedCount = Math.max(a.hintsUsedCount, b.hintsUsedCount, hintUsed ? 1 : 0);
  const wrongSubmissions = Math.max(a.wrongSubmissions, b.wrongSubmissions);
  const alreadySeenBeforeAttempt = a.alreadySeenBeforeAttempt || b.alreadySeenBeforeAttempt;
  const firstSubmissionCorrect =
    a.firstSubmissionCorrect && b.firstSubmissionCorrect && wrongSubmissions === 0;
  return evaluateQuestionOutcome({
    challengeId: a.challengeId,
    attemptId: a.attemptId ?? b.attemptId,
    alreadySeenBeforeAttempt,
    hintUsed,
    hintsUsedCount,
    firstSubmissionCorrect,
    firstSubmittedValue: firstSubmissionCorrect ? a.firstSubmittedValue : b.firstSubmittedValue,
    wrongSubmissions,
    solved: a.solved || b.solved,
    isTransfer: a.isTransfer ?? b.isTransfer,
  });
}

function summarizeOutcomes(outcomes: QuestionAttemptOutcome[], now: number, xpBreakdown: TrialXpBreakdown): TrialAttemptSummary {
  const totalQuestions = outcomes.length;
  const hintedCount = outcomes.filter((o) => o.hintUsed).length;
  const wrongSubmissions = outcomes.reduce((acc, o) => acc + o.wrongSubmissions, 0);
  const alreadySeenCount = outcomes.filter((o) => o.alreadySeenBeforeAttempt).length;
  const firstTryUnaidedCount = outcomes.filter(
    (o) => o.solved && o.firstSubmissionCorrect && !o.hintUsed
  ).length;
  const practiceStarsEarned = computePracticeStars(wrongSubmissions, hintedCount);
  const qualifiedForIndependent =
    totalQuestions > 0 && outcomes.every((o) => o.outcome === 'independent');

  return {
    timestamp: now,
    totalQuestions,
    firstTryUnaidedCount,
    hintedCount,
    wrongSubmissions,
    alreadySeenCount,
    practiceStarsEarned,
    qualifiedForIndependent,
    xpBreakdown,
  };
}

/**
 * Finalizes a full Trial Arena run, separating assisted practice from independent evidence
 * and enforcing one-time completion/star/independent bonuses with zero XP farming on repeats.
 */
export function applyTrialCompletion(
  state: PersistedState,
  conceptId: string,
  outcomes: QuestionAttemptOutcome[],
  now = Date.now(),
  options?: { questionAlreadyRecorded?: boolean; trialAttemptId?: string }
): { nextState: PersistedState; summary: TrialAttemptSummary } {
  const activeTrial = state.activeTrialsByConcept[conceptId];
  const trialAttemptId = options?.trialAttemptId ?? (!activeTrial?.finished ? activeTrial?.attemptId : undefined);

  // Strict idempotency guard: finishing the same trialAttemptId twice is a 0-XP no-op
  if (trialAttemptId && state.creditedTrialAttemptIds[trialAttemptId]) {
    const baseSummary = activeTrial?.summary ?? state.conceptRecords[conceptId]?.lastAttempt;
    const duplicateXpBreakdown: TrialXpBreakdown = {
      firstCompletionXp: 0,
      starUpgradeXp: 0,
      independentEvidenceXp: 0,
      repeatPracticeXp: 0,
      totalXp: 0,
      policyNote: 'Replay/duplicate submit guard: bonuses already recorded for this attempt.',
    };
    const existingSummary = baseSummary
      ? { ...baseSummary, xpBreakdown: duplicateXpBreakdown }
      : summarizeOutcomes(outcomes, now, duplicateXpBreakdown);
    return { nextState: state, summary: existingSummary };
  }

  // Reconcile submitted outcomes against persisted active-attempt telemetry when inside the same active trial
  const inSameActiveTrial = Boolean(
    activeTrial && !activeTrial.finished && (!trialAttemptId || activeTrial.attemptId === trialAttemptId)
  );
  const reconciledOutcomes = outcomes.map((o) => {
    let resolved = o;
    if (inSameActiveTrial) {
      const persistedAttempt = state.activeAttemptsByQuestion[getAttemptKey(conceptId, o.challengeId)];
      if (persistedAttempt && persistedAttempt.outcome) {
        resolved = mergeConservativeOutcome(resolved, persistedAttempt.outcome);
      } else if (persistedAttempt) {
        const persistedAsOutcome = evaluateQuestionOutcome({
          challengeId: o.challengeId,
          attemptId: persistedAttempt.attemptId,
          alreadySeenBeforeAttempt:
            o.alreadySeenBeforeAttempt || persistedAttempt.alreadySeenBeforeAttempt,
          hintUsed: o.hintUsed || persistedAttempt.hintLevelExposed > 0,
          hintsUsedCount: Math.max(o.hintsUsedCount, persistedAttempt.hintLevelExposed),
          firstSubmissionCorrect:
            o.firstSubmissionCorrect &&
            (persistedAttempt.firstSubmissionCorrect ?? true) &&
            persistedAttempt.wrongSubmissions === 0,
          firstSubmittedValue:
            persistedAttempt.firstSubmittedValue ?? o.firstSubmittedValue,
          wrongSubmissions: Math.max(o.wrongSubmissions, persistedAttempt.wrongSubmissions),
          solved: o.solved || persistedAttempt.solved,
          isTransfer: o.isTransfer,
        });
        resolved = mergeConservativeOutcome(resolved, persistedAsOutcome);
      }
      const persistedTrialOutcome = activeTrial?.outcomes[o.challengeId];
      if (persistedTrialOutcome) {
        resolved = mergeConservativeOutcome(resolved, persistedTrialOutcome);
      }
    }
    return resolved;
  });

  const nextQuestionRecords = { ...state.questionRecords };
  if (!options?.questionAlreadyRecorded) {
    for (const o of reconciledOutcomes) {
      nextQuestionRecords[o.challengeId] = mergeQuestionRecord(
        nextQuestionRecords[o.challengeId],
        o,
        now
      );
    }
  }

  const totalQuestions = reconciledOutcomes.length;
  const hintedCount = reconciledOutcomes.filter((o) => o.hintUsed).length;
  const wrongSubmissions = reconciledOutcomes.reduce((acc, o) => acc + o.wrongSubmissions, 0);
  const alreadySeenCount = reconciledOutcomes.filter((o) => o.alreadySeenBeforeAttempt).length;
  const firstTryUnaidedCount = reconciledOutcomes.filter(
    (o) => o.solved && o.firstSubmissionCorrect && !o.hintUsed
  ).length;

  const practiceStarsEarned = computePracticeStars(wrongSubmissions, hintedCount);
  const qualifiedForIndependent =
    totalQuestions > 0 && reconciledOutcomes.every((o) => o.outcome === 'independent');

  const prevRecord = state.conceptRecords[conceptId] ?? createEmptyConceptRecord(conceptId);
  const prevStars = Math.max(prevRecord.practiceStars, state.starsByConcept[conceptId] ?? 0);
  const bestStars = Math.max(prevStars, practiceStarsEarned);

  const nextLedger = { ...state.xpLedger };
  const firstKey = `trial:first:${conceptId}`;
  const alreadyFirstCompleted = prevRecord.firstCompletionAwarded || firstKey in nextLedger;
  const firstCompletionXp = alreadyFirstCompleted ? 0 : REWARD_POLICY.FIRST_COMPLETION_XP;
  if (firstCompletionXp > 0) {
    nextLedger[firstKey] = REWARD_POLICY.FIRST_COMPLETION_XP;
  }

  let starUpgradeXp = 0;
  for (let tier = prevStars + 1; tier <= bestStars; tier++) {
    const starKey = `trial:star:${conceptId}:${tier}`;
    if (!(starKey in nextLedger)) {
      nextLedger[starKey] = REWARD_POLICY.STAR_TIER_UPGRADE_XP;
      starUpgradeXp += REWARD_POLICY.STAR_TIER_UPGRADE_XP;
    }
  }

  const nextEvidenceStatus: EvidenceStatus = qualifiedForIndependent
    ? 'independent'
    : upgradeEvidenceStatus(prevRecord.evidenceStatus, 'practice');

  const indKey = `trial:independent:${conceptId}`;
  const alreadyIndAwarded = prevRecord.independentBonusAwarded || indKey in nextLedger;
  const independentEvidenceXp =
    qualifiedForIndependent && !alreadyIndAwarded
      ? REWARD_POLICY.INDEPENDENT_EVIDENCE_XP
      : 0;
  if (independentEvidenceXp > 0) {
    nextLedger[indKey] = REWARD_POLICY.INDEPENDENT_EVIDENCE_XP;
  }

  const repeatPracticeXp =
    firstCompletionXp === 0 && starUpgradeXp === 0 && independentEvidenceXp === 0
      ? REWARD_POLICY.REPEAT_IDENTICAL_XP
      : 0;

  const totalXp = firstCompletionXp + starUpgradeXp + independentEvidenceXp + repeatPracticeXp;

  let policyNote = 'Practice recorded.';
  if (firstCompletionXp > 0 && independentEvidenceXp > 0) {
    policyNote =
      'First completion + Practice star tiers + one-time Independent Evidence bonus awarded.';
  } else if (firstCompletionXp > 0) {
    policyNote =
      'First completion + Practice star tiers awarded. Earn Independent Evidence via an unseen unaided run or fresh transfer check.';
  } else if (independentEvidenceXp > 0 || starUpgradeXp > 0) {
    policyNote = 'One-time tier/independent upgrade bonus awarded.';
  } else {
    policyNote =
      'Replay policy: repeating an already-credited trial awards 0 repeat XP (no farming) while keeping practice open.';
  }

  const xpBreakdown: TrialXpBreakdown = {
    firstCompletionXp,
    starUpgradeXp,
    independentEvidenceXp,
    repeatPracticeXp,
    totalXp,
    policyNote,
  };

  const summary: TrialAttemptSummary = {
    timestamp: now,
    totalQuestions,
    firstTryUnaidedCount,
    hintedCount,
    wrongSubmissions,
    alreadySeenCount,
    practiceStarsEarned,
    qualifiedForIndependent,
    xpBreakdown,
  };

  const isCleanUnaidedAttempt = hintedCount === 0 && wrongSubmissions === 0;

  const nextConceptRecord: ConceptProgressRecord = {
    ...prevRecord,
    practiceStars: bestStars,
    evidenceStatus: nextEvidenceStatus,
    firstCompletionAwarded: true,
    independentBonusAwarded:
      prevRecord.independentBonusAwarded || independentEvidenceXp > 0,
    assistedCompletions: prevRecord.assistedCompletions + (isCleanUnaidedAttempt ? 0 : 1),
    unaidedCompletions: prevRecord.unaidedCompletions + (isCleanUnaidedAttempt ? 1 : 0),
    lastAttempt: summary,
  };

  const nextTrials = { ...state.activeTrialsByConcept };
  if (activeTrial && !activeTrial.finished) {
    const mergedTrialOutcomes: Record<string, QuestionAttemptOutcome> = { ...activeTrial.outcomes };
    for (const o of reconciledOutcomes) {
      mergedTrialOutcomes[o.challengeId] = o;
    }
    nextTrials[conceptId] = {
      ...activeTrial,
      updatedAt: now,
      outcomes: mergedTrialOutcomes,
      finished: true,
      summary,
    };
  }

  const nextCreditedIds = trialAttemptId
    ? { ...state.creditedTrialAttemptIds, [trialAttemptId]: true }
    : state.creditedTrialAttemptIds;

  return {
    nextState: {
      ...state,
      xpLedger: nextLedger,
      xp: computeTotalXp(state.legacyBaselineXp, nextLedger),
      starsByConcept: {
        ...state.starsByConcept,
        [conceptId]: bestStars,
      },
      conceptRecords: {
        ...state.conceptRecords,
        [conceptId]: nextConceptRecord,
      },
      questionRecords: nextQuestionRecords,
      activeTrialsByConcept: nextTrials,
      creditedTrialAttemptIds: nextCreditedIds,
    },
    summary,
  };
}

function minOptionalTimestamp(a?: number, b?: number): number | undefined {
  if (typeof a === 'number' && typeof b === 'number') return Math.min(a, b);
  return typeof a === 'number' ? a : typeof b === 'number' ? b : undefined;
}

function reconcileQuestionHistoryPair(
  a: QuestionHistoryRecord | undefined,
  b: QuestionHistoryRecord | undefined
): QuestionHistoryRecord {
  if (!a) return b!;
  if (!b) return a;

  const everHinted = a.everHinted || b.everHinted;
  const everWrongSubmission = Boolean(a.everWrongSubmission) || Boolean(b.everWrongSubmission);
  const hasSubmitted = Boolean(a.hasSubmitted) || Boolean(b.hasSubmitted);
  const hintExposedAt = minOptionalTimestamp(a.hintExposedAt, b.hintExposedAt);
  const firstSubmittedAt = minOptionalTimestamp(a.firstSubmittedAt, b.firstSubmittedAt);
  const independentRecordedAt = minOptionalTimestamp(a.independentRecordedAt, b.independentRecordedAt);

  let firstSubmissionCorrect = false;
  if (a.hasSubmitted && b.hasSubmitted) {
    if (typeof a.firstSubmittedAt === 'number' && typeof b.firstSubmittedAt === 'number') {
      firstSubmissionCorrect =
        a.firstSubmittedAt < b.firstSubmittedAt
          ? a.firstSubmissionCorrect
          : b.firstSubmittedAt < a.firstSubmittedAt
            ? b.firstSubmissionCorrect
            : a.firstSubmissionCorrect && b.firstSubmissionCorrect;
    } else {
      firstSubmissionCorrect = a.firstSubmissionCorrect && b.firstSubmissionCorrect;
    }
  } else if (a.hasSubmitted) {
    firstSubmissionCorrect = a.firstSubmissionCorrect;
  } else if (b.hasSubmitted) {
    firstSubmissionCorrect = b.firstSubmissionCorrect;
  }

  // If independent evidence was recorded strictly before any subsequent hint or wrong replay, preserve it;
  // otherwise any hint/wrong submission on or before independentRecordedAt forces Practice.
  const independentInvalidatedByHint =
    everHinted &&
    typeof independentRecordedAt === 'number' &&
    (typeof hintExposedAt !== 'number' || hintExposedAt <= independentRecordedAt);
  const independentInvalidatedByWrong =
    everWrongSubmission &&
    typeof independentRecordedAt === 'number' &&
    (typeof firstSubmittedAt !== 'number' || firstSubmittedAt <= independentRecordedAt);

  const canRemainIndependent =
    (a.status === 'independent' || b.status === 'independent') &&
    !independentInvalidatedByHint &&
    !independentInvalidatedByWrong &&
    !(everHinted && typeof independentRecordedAt !== 'number') &&
    !(everWrongSubmission && typeof independentRecordedAt !== 'number');

  const status: QuestionEvidenceStatus = canRemainIndependent ? 'independent' : 'practice';

  const latest =
    (b.firstSubmittedAt ?? b.hintExposedAt ?? 0) >= (a.firstSubmittedAt ?? a.hintExposedAt ?? 0) ? b : a;

  return {
    challengeId: a.challengeId,
    seenCount: Math.max(a.seenCount, b.seenCount),
    firstSubmissionCorrect,
    lastFirstSubmissionCorrect: latest.lastFirstSubmissionCorrect,
    everHinted,
    everWrongSubmission,
    hasSubmitted,
    firstSubmittedValue:
      typeof a.firstSubmittedAt === 'number' && typeof b.firstSubmittedAt === 'number'
        ? a.firstSubmittedAt <= b.firstSubmittedAt
          ? a.firstSubmittedValue
          : b.firstSubmittedValue
        : a.firstSubmittedValue ?? b.firstSubmittedValue,
    firstSubmittedAt,
    hintExposedAt,
    firstAttemptId: a.firstAttemptId ?? b.firstAttemptId,
    lastAttemptId: latest.lastAttemptId ?? a.lastAttemptId ?? b.lastAttemptId,
    status,
    independentRecordedAt: status === 'independent' ? independentRecordedAt : undefined,
  };
}

function reconcileActiveAttemptPair(
  a: ActiveQuestionAttempt | undefined,
  b: ActiveQuestionAttempt | undefined
): ActiveQuestionAttempt {
  if (!a) return b!;
  if (!b) return a;

  const hintLevelExposed = Math.max(a.hintLevelExposed, b.hintLevelExposed) as 0 | 1 | 2;
  const wrongSubmissions = Math.max(a.wrongSubmissions, b.wrongSubmissions);
  const alreadySeenBeforeAttempt = a.alreadySeenBeforeAttempt || b.alreadySeenBeforeAttempt;
  const aSubmitted = a.firstSubmittedValue !== undefined;
  const bSubmitted = b.firstSubmittedValue !== undefined;

  let firstSubmittedValue: string | undefined;
  let firstSubmissionCorrect: boolean | undefined;
  let firstSubmittedAt: number | undefined;
  if (aSubmitted && bSubmitted) {
    const aTime = a.firstSubmittedAt ?? a.updatedAt;
    const bTime = b.firstSubmittedAt ?? b.updatedAt;
    if (aTime < bTime) {
      firstSubmittedValue = a.firstSubmittedValue;
      firstSubmissionCorrect = a.firstSubmissionCorrect;
      firstSubmittedAt = aTime;
    } else if (bTime < aTime) {
      firstSubmittedValue = b.firstSubmittedValue;
      firstSubmissionCorrect = b.firstSubmissionCorrect;
      firstSubmittedAt = bTime;
    } else {
      firstSubmissionCorrect = Boolean(a.firstSubmissionCorrect) && Boolean(b.firstSubmissionCorrect);
      firstSubmittedValue = firstSubmissionCorrect ? a.firstSubmittedValue : b.firstSubmittedValue;
      firstSubmittedAt = aTime;
    }
  } else if (aSubmitted) {
    firstSubmittedValue = a.firstSubmittedValue;
    firstSubmissionCorrect = a.firstSubmissionCorrect;
    firstSubmittedAt = a.firstSubmittedAt;
  } else if (bSubmitted) {
    firstSubmittedValue = b.firstSubmittedValue;
    firstSubmissionCorrect = b.firstSubmissionCorrect;
    firstSubmittedAt = b.firstSubmittedAt;
  }

  const solved = a.solved || b.solved;
  const hintUsed = a.isTransfer && b.isTransfer ? false : hintLevelExposed > 0;
  const mergedOutcome = solved
    ? evaluateQuestionOutcome({
        challengeId: a.challengeId,
        attemptId: a.attemptId,
        alreadySeenBeforeAttempt,
        hintUsed,
        hintsUsedCount: hintUsed ? hintLevelExposed : 0,
        firstSubmissionCorrect: Boolean(firstSubmissionCorrect) && wrongSubmissions === 0,
        firstSubmittedValue: firstSubmittedValue ?? a.outcome?.firstSubmittedValue ?? b.outcome?.firstSubmittedValue ?? '',
        wrongSubmissions,
        solved: true,
        isTransfer: a.isTransfer && b.isTransfer,
      })
    : undefined;

  const latest = b.updatedAt >= a.updatedAt ? b : a;

  return {
    attemptId: a.startedAt <= b.startedAt ? a.attemptId : b.attemptId,
    trialAttemptId: a.startedAt <= b.startedAt ? a.trialAttemptId : b.trialAttemptId,
    conceptId: a.conceptId,
    challengeId: a.challengeId,
    isTransfer: a.isTransfer && b.isTransfer,
    startedAt: Math.min(a.startedAt, b.startedAt),
    updatedAt: Math.max(a.updatedAt, b.updatedAt),
    hintLevelExposed,
    hintExposedAt: minOptionalTimestamp(a.hintExposedAt, b.hintExposedAt),
    firstSubmittedValue,
    firstSubmissionCorrect,
    firstSubmittedAt,
    wrongSubmissions,
    solved,
    solvedAt: minOptionalTimestamp(a.solvedAt, b.solvedAt),
    outcome: mergedOutcome,
    alreadySeenBeforeAttempt,
    selectedOptionIndex: latest.selectedOptionIndex ?? a.selectedOptionIndex ?? b.selectedOptionIndex,
    lastFeedback: latest.lastFeedback ?? a.lastFeedback ?? b.lastFeedback,
  };
}

/**
 * Pure monotonic cross-tab reconciliation: merges two state snapshots so hint exposures,
 * wrong submissions, active trials, and XP ledger credits across tabs are never lost or double-paid.
 */
export function reconcileCrossTabState(base: PersistedState, incoming: PersistedState): PersistedState {
  const legacyBaselineXp = Math.max(base.legacyBaselineXp ?? 0, incoming.legacyBaselineXp ?? 0);

  const xpLedger: Record<string, number> = { ...base.xpLedger };
  for (const [k, v] of Object.entries(incoming.xpLedger)) {
    xpLedger[k] = Math.max(xpLedger[k] ?? 0, v);
  }

  const starsByConcept: Record<string, number> = { ...base.starsByConcept };
  for (const [k, v] of Object.entries(incoming.starsByConcept)) {
    starsByConcept[k] = Math.max(starsByConcept[k] ?? 0, v);
  }

  const completedQuests: Record<string, boolean> = { ...base.completedQuests };
  for (const [k, v] of Object.entries(incoming.completedQuests)) {
    if (v) completedQuests[k] = true;
  }

  const creditedTrialAttemptIds: Record<string, boolean> = { ...base.creditedTrialAttemptIds };
  for (const [k, v] of Object.entries(incoming.creditedTrialAttemptIds)) {
    if (v) creditedTrialAttemptIds[k] = true;
  }

  const trialResetTimestamps: Record<string, number> = { ...base.trialResetTimestamps };
  for (const [k, v] of Object.entries(incoming.trialResetTimestamps)) {
    trialResetTimestamps[k] = Math.max(trialResetTimestamps[k] ?? 0, v);
  }

  const questionRecords: Record<string, QuestionHistoryRecord> = {};
  const allQuestionKeys = new Set([
    ...Object.keys(base.questionRecords),
    ...Object.keys(incoming.questionRecords),
  ]);
  for (const qId of allQuestionKeys) {
    questionRecords[qId] = reconcileQuestionHistoryPair(
      base.questionRecords[qId],
      incoming.questionRecords[qId]
    );
  }

  const activeAttemptsByQuestion: Record<string, ActiveQuestionAttempt> = {};
  const allAttemptKeys = new Set([
    ...Object.keys(base.activeAttemptsByQuestion),
    ...Object.keys(incoming.activeAttemptsByQuestion),
  ]);
  for (const key of allAttemptKeys) {
    const rawA = base.activeAttemptsByQuestion[key];
    const rawB = incoming.activeAttemptsByQuestion[key];
    const conceptId = (rawA ?? rawB).conceptId;
    const resetTs = trialResetTimestamps[conceptId] ?? 0;
    const a = rawA && rawA.startedAt > resetTs ? rawA : undefined;
    const b = rawB && rawB.startedAt > resetTs ? rawB : undefined;
    if (a || b) {
      activeAttemptsByQuestion[key] = reconcileActiveAttemptPair(a, b);
    }
  }

  const activeTrialsByConcept: Record<string, ActiveTrialSession> = {};
  const allTrialKeys = new Set([
    ...Object.keys(base.activeTrialsByConcept),
    ...Object.keys(incoming.activeTrialsByConcept),
  ]);
  for (const cId of allTrialKeys) {
    const resetTs = trialResetTimestamps[cId] ?? 0;
    const rawA = base.activeTrialsByConcept[cId];
    const rawB = incoming.activeTrialsByConcept[cId];
    const a = rawA && rawA.startedAt > resetTs ? rawA : undefined;
    const b = rawB && rawB.startedAt > resetTs ? rawB : undefined;
    if (!a && !b) continue;
    const mergedOutcomes: Record<string, QuestionAttemptOutcome> = {};
    const outcomeKeys = new Set([
      ...Object.keys(a?.outcomes ?? {}),
      ...Object.keys(b?.outcomes ?? {}),
    ]);
    for (const qId of outcomeKeys) {
      const oa = a?.outcomes[qId];
      const ob = b?.outcomes[qId];
      const attempt = activeAttemptsByQuestion[getAttemptKey(cId, qId)];
      let resolved = oa && ob ? mergeConservativeOutcome(oa, ob) : (oa ?? ob)!;
      if (attempt?.outcome) {
        resolved = mergeConservativeOutcome(resolved, attempt.outcome);
      }
      mergedOutcomes[qId] = resolved;
    }

    const finished = Boolean(a?.finished) || Boolean(b?.finished);
    const chosenSummary =
      (b?.summary?.timestamp ?? 0) >= (a?.summary?.timestamp ?? 0) ? b?.summary ?? a?.summary : a?.summary;

    const latest = (b?.updatedAt ?? 0) >= (a?.updatedAt ?? 0) ? b ?? a : a ?? b;
    activeTrialsByConcept[cId] = {
      attemptId: (a && b ? (a.startedAt <= b.startedAt ? a.attemptId : b.attemptId) : (a ?? b)!.attemptId),
      conceptId: cId,
      startedAt: Math.min(a?.startedAt ?? Infinity, b?.startedAt ?? Infinity),
      updatedAt: Math.max(a?.updatedAt ?? 0, b?.updatedAt ?? 0),
      currentIndex: Math.max(a?.currentIndex ?? 0, b?.currentIndex ?? 0),
      outcomes: mergedOutcomes,
      finished,
      summary: finished
        ? chosenSummary
          ? summarizeOutcomes(
              Object.values(mergedOutcomes).length > 0 ? Object.values(mergedOutcomes) : [],
              chosenSummary.timestamp,
              chosenSummary.xpBreakdown
            )
          : undefined
        : latest?.summary,
    };
  }

  const conceptRecords: Record<string, ConceptProgressRecord> = {};
  const allConceptKeys = new Set([
    ...Object.keys(base.conceptRecords),
    ...Object.keys(incoming.conceptRecords),
  ]);
  for (const cId of allConceptKeys) {
    const a = base.conceptRecords[cId];
    const b = incoming.conceptRecords[cId];
    if (!a) {
      conceptRecords[cId] = b!;
      continue;
    }
    if (!b) {
      conceptRecords[cId] = a;
      continue;
    }
    const transferPassedIds = Array.from(new Set([...a.transferPassedIds, ...b.transferPassedIds]));
    const latestAttempt =
      (b.lastAttempt?.timestamp ?? 0) >= (a.lastAttempt?.timestamp ?? 0) ? b.lastAttempt : a.lastAttempt;
    conceptRecords[cId] = {
      conceptId: cId,
      practiceStars: Math.max(a.practiceStars, b.practiceStars, starsByConcept[cId] ?? 0),
      evidenceStatus: upgradeEvidenceStatus(a.evidenceStatus, b.evidenceStatus),
      firstCompletionAwarded: a.firstCompletionAwarded || b.firstCompletionAwarded,
      independentBonusAwarded: a.independentBonusAwarded || b.independentBonusAwarded,
      assistedCompletions: Math.max(a.assistedCompletions, b.assistedCompletions),
      unaidedCompletions: Math.max(a.unaidedCompletions, b.unaidedCompletions),
      legacyMigrated: a.legacyMigrated || b.legacyMigrated,
      transferPassedIds,
      lastAttempt: latestAttempt,
    };
  }

  return {
    schemaVersion: 3,
    xp: computeTotalXp(legacyBaselineXp, xpLedger),
    legacyBaselineXp,
    xpLedger,
    starsByConcept,
    completedQuests,
    explorerMode: incoming.explorerMode,
    muted: incoming.muted,
    cognitiveDepth: incoming.cognitiveDepth,
    conceptRecords,
    questionRecords,
    activeAttemptsByQuestion,
    activeTrialsByConcept,
    trialResetTimestamps,
    creditedTrialAttemptIds,
  };
}

/**
 * Migrates legacy v1 and v2 saves (`axioma_save_v1`) to schema v3 without discarding existing XP,
 * stars, quests, or Campaign unlock eligibility. Existing stars without granular
 * evidence metadata are classified as `legacy_practice` ("Prior Practice").
 */
export function migratePersistedState(raw: unknown): PersistedState {
  if (!raw || typeof raw !== 'object') return DEFAULT_PERSISTED_STATE;
  const parsed = raw as Partial<PersistedState>;

  const rawXp = typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? Math.max(0, parsed.xp) : 0;

  const xpLedger: Record<string, number> = {};
  if (parsed.xpLedger && typeof parsed.xpLedger === 'object') {
    for (const [k, v] of Object.entries(parsed.xpLedger)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        xpLedger[k] = v;
      }
    }
  }

  const hasExplicitBaseline =
    typeof parsed.legacyBaselineXp === 'number' && Number.isFinite(parsed.legacyBaselineXp);
  const legacyBaselineXp = hasExplicitBaseline ? Math.max(0, parsed.legacyBaselineXp!) : rawXp;
  const computedXp = computeTotalXp(legacyBaselineXp, xpLedger);
  const xp = hasExplicitBaseline ? Math.max(rawXp, computedXp) : rawXp;

  const starsByConcept: Record<string, number> = {};
  if (parsed.starsByConcept && typeof parsed.starsByConcept === 'object') {
    for (const [k, v] of Object.entries(parsed.starsByConcept)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        starsByConcept[k] = v;
      }
    }
  }

  const completedQuests: Record<string, boolean> =
    parsed.completedQuests && typeof parsed.completedQuests === 'object'
      ? { ...parsed.completedQuests }
      : {};

  const explorerMode =
    typeof parsed.explorerMode === 'boolean' ? parsed.explorerMode : true;
  const muted = typeof parsed.muted === 'boolean' ? parsed.muted : false;
  const cognitiveDepth: CognitiveDepth =
    parsed.cognitiveDepth === 'story' ||
    parsed.cognitiveDepth === 'visual' ||
    parsed.cognitiveDepth === 'formal'
      ? parsed.cognitiveDepth
      : 'visual';

  const conceptRecords: Record<string, ConceptProgressRecord> =
    parsed.conceptRecords && typeof parsed.conceptRecords === 'object'
      ? { ...parsed.conceptRecords }
      : {};

  for (const [conceptId, stars] of Object.entries(starsByConcept)) {
    if (stars >= 1 && !conceptRecords[conceptId]) {
      conceptRecords[conceptId] = {
        conceptId,
        practiceStars: stars,
        evidenceStatus: 'legacy_practice',
        firstCompletionAwarded: true,
        independentBonusAwarded: false,
        assistedCompletions: 0,
        unaidedCompletions: 0,
        legacyMigrated: true,
        transferPassedIds: [],
      };
    }
  }

  const questionRecords: Record<string, QuestionHistoryRecord> =
    parsed.questionRecords && typeof parsed.questionRecords === 'object'
      ? { ...parsed.questionRecords }
      : {};

  const activeAttemptsByQuestion: Record<string, ActiveQuestionAttempt> =
    parsed.activeAttemptsByQuestion && typeof parsed.activeAttemptsByQuestion === 'object'
      ? { ...parsed.activeAttemptsByQuestion }
      : {};

  const activeTrialsByConcept: Record<string, ActiveTrialSession> =
    parsed.activeTrialsByConcept && typeof parsed.activeTrialsByConcept === 'object'
      ? { ...parsed.activeTrialsByConcept }
      : {};

  const trialResetTimestamps: Record<string, number> =
    parsed.trialResetTimestamps && typeof parsed.trialResetTimestamps === 'object'
      ? { ...parsed.trialResetTimestamps }
      : {};

  const creditedTrialAttemptIds: Record<string, boolean> =
    parsed.creditedTrialAttemptIds && typeof parsed.creditedTrialAttemptIds === 'object'
      ? { ...parsed.creditedTrialAttemptIds }
      : {};

  return {
    schemaVersion: 3,
    xp,
    legacyBaselineXp,
    xpLedger,
    starsByConcept,
    completedQuests,
    explorerMode,
    muted,
    cognitiveDepth,
    conceptRecords,
    questionRecords,
    activeAttemptsByQuestion,
    activeTrialsByConcept,
    trialResetTimestamps,
    creditedTrialAttemptIds,
  };
}
