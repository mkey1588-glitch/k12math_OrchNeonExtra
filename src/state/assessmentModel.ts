import {
  CognitiveDepth,
  ConceptProgressRecord,
  EvidenceStatus,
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
  starsByConcept: Record<string, number>;
  completedQuests: Record<string, boolean>;
  explorerMode: boolean;
  muted: boolean;
  cognitiveDepth: CognitiveDepth;
  conceptRecords: Record<string, ConceptProgressRecord>;
  questionRecords: Record<string, QuestionHistoryRecord>;
}

export const DEFAULT_PERSISTED_STATE: PersistedState = {
  schemaVersion: 2,
  xp: 0,
  starsByConcept: {},
  completedQuests: {},
  explorerMode: true,
  muted: false,
  cognitiveDepth: 'visual',
  conceptRecords: {},
  questionRecords: {},
};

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
    solved && firstSubmissionCorrect && !hintUsed && !alreadySeenBeforeAttempt
      ? 'independent'
      : 'practice';

  return {
    challengeId,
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

function mergeQuestionRecord(
  prev: QuestionHistoryRecord | undefined,
  outcome: QuestionAttemptOutcome,
  now: number
): QuestionHistoryRecord {
  const seenCount = (prev?.seenCount ?? 0) + 1;
  const everHinted = (prev?.everHinted ?? false) || outcome.hintUsed;
  const priorIndependent = prev?.status === 'independent';
  const nextStatus: QuestionEvidenceStatus =
    priorIndependent || outcome.outcome === 'independent' ? 'independent' : 'practice';

  return {
    challengeId: outcome.challengeId,
    seenCount,
    firstSubmissionCorrect: prev ? prev.firstSubmissionCorrect : outcome.firstSubmissionCorrect,
    lastFirstSubmissionCorrect: outcome.firstSubmissionCorrect,
    everHinted,
    status: nextStatus,
    independentRecordedAt:
      prev?.independentRecordedAt ?? (nextStatus === 'independent' ? now : undefined),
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

  if (outcome.solved) {
    if (outcome.isTransfer && outcome.outcome === 'independent') {
      if (!transferPassedIds.includes(outcome.challengeId)) {
        transferPassedIds = [...transferPassedIds, outcome.challengeId];
      }
      if (nextStatus !== 'independent') {
        nextStatus = 'independent';
        newlyIndependent = true;
      }
      if (!independentBonusAwarded) {
        independentBonusAwarded = true;
        xpAwarded = REWARD_POLICY.INDEPENDENT_EVIDENCE_XP;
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
      xp: state.xp + xpAwarded,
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

/**
 * Finalizes a full Trial Arena run, separating assisted practice from independent evidence
 * and enforcing one-time completion/star/independent bonuses with zero XP farming on repeats.
 */
export function applyTrialCompletion(
  state: PersistedState,
  conceptId: string,
  outcomes: QuestionAttemptOutcome[],
  now = Date.now(),
  options?: { questionAlreadyRecorded?: boolean }
): { nextState: PersistedState; summary: TrialAttemptSummary } {
  const nextQuestionRecords = { ...state.questionRecords };
  if (!options?.questionAlreadyRecorded) {
    for (const o of outcomes) {
      nextQuestionRecords[o.challengeId] = mergeQuestionRecord(
        nextQuestionRecords[o.challengeId],
        o,
        now
      );
    }
  }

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

  const prevRecord = state.conceptRecords[conceptId] ?? createEmptyConceptRecord(conceptId);
  const prevStars = Math.max(prevRecord.practiceStars, state.starsByConcept[conceptId] ?? 0);
  const bestStars = Math.max(prevStars, practiceStarsEarned);

  const firstCompletionXp = prevRecord.firstCompletionAwarded
    ? 0
    : REWARD_POLICY.FIRST_COMPLETION_XP;

  const starDelta = Math.max(0, bestStars - prevStars);
  const starUpgradeXp =
    prevStars === 0
      ? bestStars * REWARD_POLICY.STAR_TIER_UPGRADE_XP
      : starDelta * REWARD_POLICY.STAR_TIER_UPGRADE_XP;

  const nextEvidenceStatus: EvidenceStatus = qualifiedForIndependent
    ? 'independent'
    : upgradeEvidenceStatus(prevRecord.evidenceStatus, 'practice');

  const independentEvidenceXp =
    qualifiedForIndependent && !prevRecord.independentBonusAwarded
      ? REWARD_POLICY.INDEPENDENT_EVIDENCE_XP
      : 0;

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

  return {
    nextState: {
      ...state,
      xp: state.xp + totalXp,
      starsByConcept: {
        ...state.starsByConcept,
        [conceptId]: bestStars,
      },
      conceptRecords: {
        ...state.conceptRecords,
        [conceptId]: nextConceptRecord,
      },
      questionRecords: nextQuestionRecords,
    },
    summary,
  };
}

/**
 * Migrates legacy v1 saves (`axioma_save_v1`) without discarding existing XP,
 * stars, quests, or Campaign unlock eligibility. Existing stars without granular
 * evidence metadata are classified as `legacy_practice` ("Prior Practice").
 */
export function migratePersistedState(raw: unknown): PersistedState {
  if (!raw || typeof raw !== 'object') return DEFAULT_PERSISTED_STATE;
  const parsed = raw as Partial<PersistedState>;

  const xp = typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0;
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

  return {
    schemaVersion: 2,
    xp,
    starsByConcept,
    completedQuests,
    explorerMode,
    muted,
    cognitiveDepth,
    conceptRecords,
    questionRecords,
  };
}
