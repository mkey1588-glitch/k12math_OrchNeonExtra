import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PERSISTED_STATE,
  REWARD_POLICY,
  advanceActiveTrialIndex,
  applyHintExposure,
  applyQuestionSubmission,
  applySingleQuestionOutcome,
  applyTrialCompletion,
  computePracticeStars,
  evaluateQuestionOutcome,
  getAttemptKey,
  migratePersistedState,
  reconcileCrossTabState,
  startNewTrialAttempt,
} from '../state/assessmentModel';

describe('P0 Assessment & Progression Model', () => {
  it('distinguishes an all-correct hinted trial from an all-correct unhinted trial', () => {
    const hintedOutcomes = [
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c1',
        alreadySeenBeforeAttempt: false,
        hintUsed: true,
        hintsUsedCount: 1,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '1/3 of Brownie A',
        wrongSubmissions: 0,
        solved: true,
      }),
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c2',
        alreadySeenBeforeAttempt: false,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '0.75',
        wrongSubmissions: 0,
        solved: true,
      }),
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c3',
        alreadySeenBeforeAttempt: false,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '6',
        wrongSubmissions: 0,
        solved: true,
      }),
    ];

    const hintedRun = applyTrialCompletion(DEFAULT_PERSISTED_STATE, 'g3-fractions-intro', hintedOutcomes, 1000);
    expect(hintedRun.summary.qualifiedForIndependent).toBe(false);
    expect(hintedRun.summary.practiceStarsEarned).toBe(2);
    expect(computePracticeStars(0, 1)).toBe(2);
    expect(hintedRun.nextState.conceptRecords['g3-fractions-intro'].evidenceStatus).toBe('practice');
    expect(hintedRun.nextState.conceptRecords['g3-fractions-intro'].independentBonusAwarded).toBe(false);
    expect(hintedRun.summary.xpBreakdown.totalXp).toBe(
      REWARD_POLICY.FIRST_COMPLETION_XP + 2 * REWARD_POLICY.STAR_TIER_UPGRADE_XP
    );

    const unaidedOutcomes = [
      evaluateQuestionOutcome({
        challengeId: 'k-counting-c1',
        alreadySeenBeforeAttempt: false,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: 'Still 6 marbles',
        wrongSubmissions: 0,
        solved: true,
      }),
      evaluateQuestionOutcome({
        challengeId: 'k-counting-c2',
        alreadySeenBeforeAttempt: false,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '8',
        wrongSubmissions: 0,
        solved: true,
      }),
      evaluateQuestionOutcome({
        challengeId: 'k-counting-c3',
        alreadySeenBeforeAttempt: false,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '12',
        wrongSubmissions: 0,
        solved: true,
      }),
    ];

    const unaidedRun = applyTrialCompletion(DEFAULT_PERSISTED_STATE, 'k-counting', unaidedOutcomes, 2000);
    expect(unaidedRun.summary.qualifiedForIndependent).toBe(true);
    expect(unaidedRun.summary.practiceStarsEarned).toBe(3);
    expect(unaidedRun.nextState.conceptRecords['k-counting'].evidenceStatus).toBe('independent');
    expect(unaidedRun.nextState.conceptRecords['k-counting'].independentBonusAwarded).toBe(true);
    expect(unaidedRun.summary.xpBreakdown.totalXp).toBe(
      REWARD_POLICY.FIRST_COMPLETION_XP +
        3 * REWARD_POLICY.STAR_TIER_UPGRADE_XP +
        REWARD_POLICY.INDEPENDENT_EVIDENCE_XP
    );
  });

  it('records practice after correction/hint and upgrades via fresh unseen unhinted transfer exactly once', () => {
    // Wrong submission then hint + correct
    const correctedQ1 = evaluateQuestionOutcome({
      challengeId: 'g3-frac-c1',
      alreadySeenBeforeAttempt: false,
      hintUsed: true,
      hintsUsedCount: 1,
      firstSubmissionCorrect: false,
      firstSubmittedValue: '1/6 of Brownie B because 6 is larger than 3',
      wrongSubmissions: 1,
      solved: true,
    });
    expect(correctedQ1.outcome).toBe('practice');

    const step1 = applySingleQuestionOutcome(DEFAULT_PERSISTED_STATE, 'g3-fractions-intro', correctedQ1, 100);
    expect(step1.nextState.questionRecords['g3-frac-c1'].status).toBe('practice');
    expect(step1.nextState.conceptRecords['g3-fractions-intro'].evidenceStatus).toBe('practice');
    expect(step1.xpAwarded).toBe(0);

    // Finish trial with c2 and c3
    const q2 = evaluateQuestionOutcome({
      challengeId: 'g3-frac-c2',
      alreadySeenBeforeAttempt: false,
      hintUsed: false,
      hintsUsedCount: 0,
      firstSubmissionCorrect: true,
      firstSubmittedValue: '0.75',
      wrongSubmissions: 0,
      solved: true,
    });
    const q3 = evaluateQuestionOutcome({
      challengeId: 'g3-frac-c3',
      alreadySeenBeforeAttempt: false,
      hintUsed: false,
      hintsUsedCount: 0,
      firstSubmissionCorrect: true,
      firstSubmittedValue: '6',
      wrongSubmissions: 0,
      solved: true,
    });
    const step2 = applyTrialCompletion(step1.nextState, 'g3-fractions-intro', [correctedQ1, q2, q3], 200, {
      questionAlreadyRecorded: true,
    });
    const xpAfterPractice = step2.nextState.xp;
    expect(step2.nextState.conceptRecords['g3-fractions-intro'].evidenceStatus).toBe('practice');

    // Repeating an identical assisted trial (same 2-star tier) yields 0 XP (no farming)
    const identicalReplayOutcomes = [
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c1',
        alreadySeenBeforeAttempt: true,
        hintUsed: true,
        hintsUsedCount: 1,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '1/3 of Brownie A',
        wrongSubmissions: 0,
        solved: true,
      }),
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c2',
        alreadySeenBeforeAttempt: true,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '0.75',
        wrongSubmissions: 0,
        solved: true,
      }),
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c3',
        alreadySeenBeforeAttempt: true,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '6',
        wrongSubmissions: 0,
        solved: true,
      }),
    ];
    const identicalReplay = applyTrialCompletion(
      step2.nextState,
      'g3-fractions-intro',
      identicalReplayOutcomes,
      250
    );
    expect(identicalReplay.summary.xpBreakdown.totalXp).toBe(0);
    expect(identicalReplay.summary.qualifiedForIndependent).toBe(false);
    expect(identicalReplay.nextState.xp).toBe(xpAfterPractice);

    // Repeating cleanly on seen questions upgrades Practice Stars from 2->3 (+30 XP once)
    // but still does NOT qualify for Independent Evidence; a 3rd repeat yields 0 XP.
    const cleanSeenOutcomes = [
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c1',
        alreadySeenBeforeAttempt: true,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '1/3 of Brownie A',
        wrongSubmissions: 0,
        solved: true,
      }),
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c2',
        alreadySeenBeforeAttempt: true,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '0.75',
        wrongSubmissions: 0,
        solved: true,
      }),
      evaluateQuestionOutcome({
        challengeId: 'g3-frac-c3',
        alreadySeenBeforeAttempt: true,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: '6',
        wrongSubmissions: 0,
        solved: true,
      }),
    ];
    const replay = applyTrialCompletion(identicalReplay.nextState, 'g3-fractions-intro', cleanSeenOutcomes, 300);
    expect(replay.summary.xpBreakdown.starUpgradeXp).toBe(REWARD_POLICY.STAR_TIER_UPGRADE_XP);
    expect(replay.summary.qualifiedForIndependent).toBe(false);

    const thirdReplay = applyTrialCompletion(replay.nextState, 'g3-fractions-intro', cleanSeenOutcomes, 350);
    expect(thirdReplay.summary.xpBreakdown.totalXp).toBe(0);
    expect(thirdReplay.summary.qualifiedForIndependent).toBe(false);

    // Fresh unseen unhinted transfer upgrades to independent and pays +60 XP once
    const transferOk = evaluateQuestionOutcome({
      challengeId: 'g3-frac-transfer-1',
      alreadySeenBeforeAttempt: false,
      hintUsed: false,
      hintsUsedCount: 0,
      firstSubmissionCorrect: true,
      firstSubmittedValue: '1/4 of Flatbread A',
      wrongSubmissions: 0,
      solved: true,
      isTransfer: true,
    });
    const transferRun = applySingleQuestionOutcome(replay.nextState, 'g3-fractions-intro', transferOk, 400);
    expect(transferRun.newlyIndependent).toBe(true);
    expect(transferRun.xpAwarded).toBe(REWARD_POLICY.INDEPENDENT_EVIDENCE_XP);
    expect(transferRun.nextState.conceptRecords['g3-fractions-intro'].evidenceStatus).toBe('independent');

    // Second transfer check or reload re-check must NOT award the bonus again
    const transferRepeat = evaluateQuestionOutcome({
      challengeId: 'g3-frac-transfer-2',
      alreadySeenBeforeAttempt: false,
      hintUsed: false,
      hintsUsedCount: 0,
      firstSubmissionCorrect: true,
      firstSubmittedValue: '1/2 of Watermelon A',
      wrongSubmissions: 0,
      solved: true,
      isTransfer: true,
    });
    const afterSecondTransfer = applySingleQuestionOutcome(
      transferRun.nextState,
      'g3-fractions-intro',
      transferRepeat,
      500
    );
    expect(afterSecondTransfer.xpAwarded).toBe(0);
    expect(afterSecondTransfer.newlyIndependent).toBe(false);
  });

  it('migrates legacy axioma_save_v1 preserving XP, stars, and categorizing as legacy_practice', () => {
    const legacyRaw = {
      xp: 415,
      starsByConcept: {
        'k-counting': 3,
        'k-place-value-10': 2,
      },
      completedQuests: { 'k-counting-q1': true },
      explorerMode: false,
      muted: true,
      cognitiveDepth: 'story',
    };

    const migrated = migratePersistedState(legacyRaw);
    expect(migrated.xp).toBe(415);
    expect(migrated.starsByConcept['k-counting']).toBe(3);
    expect(migrated.starsByConcept['k-place-value-10']).toBe(2);
    expect(migrated.explorerMode).toBe(false);
    expect(migrated.completedQuests['k-counting-q1']).toBe(true);
    expect(migrated.conceptRecords['k-counting'].evidenceStatus).toBe('legacy_practice');
    expect(migrated.conceptRecords['k-counting'].practiceStars).toBe(3);
    expect(migrated.conceptRecords['k-counting'].legacyMigrated).toBe(true);
    expect(migrated.conceptRecords['k-place-value-10'].evidenceStatus).toBe('legacy_practice');
  });

  it('persists hint exposure immediately before submission across navigation/reload and blocks independent credit', () => {
    // 1. User requests hint on g3-frac-c1 without submitting yet
    const hinted = applyHintExposure(
      DEFAULT_PERSISTED_STATE,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c1',
        hintLevel: 1,
        currentIndex: 0,
      },
      1000
    );

    const attemptKey = getAttemptKey('g3-fractions-intro', 'g3-frac-c1');
    expect(hinted.nextState.activeAttemptsByQuestion[attemptKey].hintLevelExposed).toBe(1);
    expect(hinted.nextState.questionRecords['g3-frac-c1'].everHinted).toBe(true);
    expect(hinted.nextState.questionRecords['g3-frac-c1'].hasSubmitted).toBe(false);

    // 2. Simulate full reload (serialize -> JSON parse -> migratePersistedState)
    const reloaded = migratePersistedState(JSON.parse(JSON.stringify(hinted.nextState)));
    expect(reloaded.activeAttemptsByQuestion[attemptKey].hintLevelExposed).toBe(1);

    // 3. After reload/tab switch, user submits correct answer 1/3 of Brownie A
    const q1Submit = applyQuestionSubmission(
      reloaded,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c1',
        submittedValue: '1/3 of Brownie A',
        isCorrect: true,
        isTransfer: false,
        currentIndex: 0,
      },
      2000
    );
    expect(q1Submit.outcome?.hintUsed).toBe(true);
    expect(q1Submit.outcome?.outcome).toBe('practice');
    // Still counts as 1 attempt for the same attemptId (no double-counting)
    expect(q1Submit.nextState.questionRecords['g3-frac-c1'].seenCount).toBe(1);

    // 4. User completes Q2 (0.75) and Q3 (6) cleanly
    const step2 = advanceActiveTrialIndex(q1Submit.nextState, 'g3-fractions-intro', 1, 2100);
    const q2Submit = applyQuestionSubmission(
      step2,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c2',
        submittedValue: '0.75',
        isCorrect: true,
        isTransfer: false,
        currentIndex: 1,
      },
      2200
    );
    const step3 = advanceActiveTrialIndex(q2Submit.nextState, 'g3-fractions-intro', 2, 2300);
    const q3Submit = applyQuestionSubmission(
      step3,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c3',
        submittedValue: '6',
        isCorrect: true,
        isTransfer: false,
        currentIndex: 2,
      },
      2400
    );

    const outcomes = Object.values(
      q3Submit.nextState.activeTrialsByConcept['g3-fractions-intro'].outcomes
    );
    const trialDone = applyTrialCompletion(
      q3Submit.nextState,
      'g3-fractions-intro',
      outcomes,
      2500,
      {
        questionAlreadyRecorded: true,
        trialAttemptId: q3Submit.nextState.activeTrialsByConcept['g3-fractions-intro'].attemptId,
      }
    );

    expect(trialDone.summary.hintedCount).toBe(1);
    expect(trialDone.summary.qualifiedForIndependent).toBe(false);
    expect(trialDone.summary.practiceStarsEarned).toBe(2);
    expect(trialDone.summary.xpBreakdown.independentEvidenceXp).toBe(0);
    expect(trialDone.nextState.conceptRecords['g3-fractions-intro'].evidenceStatus).toBe('practice');
    expect(trialDone.nextState.conceptRecords['g3-fractions-intro'].independentBonusAwarded).toBe(
      false
    );
  });

  it('persists wrong first submissions immediately across abandonment and prevents independent grading on return', () => {
    const wrong = applyQuestionSubmission(
      DEFAULT_PERSISTED_STATE,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c1',
        submittedValue: '1/6 of Brownie B because 6 is larger than 3',
        isCorrect: false,
        isTransfer: false,
        currentIndex: 0,
      },
      1000
    );

    expect(wrong.outcome).toBeNull();
    expect(wrong.nextState.questionRecords['g3-frac-c1'].everWrongSubmission).toBe(true);
    expect(wrong.nextState.questionRecords['g3-frac-c1'].firstSubmissionCorrect).toBe(false);
    expect(
      wrong.nextState.activeAttemptsByQuestion[getAttemptKey('g3-fractions-intro', 'g3-frac-c1')]
        .wrongSubmissions
    ).toBe(1);

    const reloaded = migratePersistedState(JSON.parse(JSON.stringify(wrong.nextState)));
    const corrected = applyQuestionSubmission(
      reloaded,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c1',
        submittedValue: '1/3 of Brownie A',
        isCorrect: true,
        isTransfer: false,
        currentIndex: 0,
      },
      2000
    );

    expect(corrected.outcome?.firstSubmissionCorrect).toBe(false);
    expect(corrected.outcome?.wrongSubmissions).toBe(1);
    expect(corrected.outcome?.outcome).toBe('practice');
  });

  it('reconciles cross-tab hint exposure and prevents double-awarding simultaneous bonuses', () => {
    // Tab 1 exposes hint; Tab 2 hasn't seen it yet and submits cleanly from stale snapshot
    const tab1Hint = applyHintExposure(
      DEFAULT_PERSISTED_STATE,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c1',
        hintLevel: 1,
        currentIndex: 0,
      },
      1000
    );
    const tab2StaleSubmit = applyQuestionSubmission(
      DEFAULT_PERSISTED_STATE,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c1',
        submittedValue: '1/3 of Brownie A',
        isCorrect: true,
        isTransfer: false,
        currentIndex: 0,
      },
      1100
    );

    const merged = reconcileCrossTabState(tab1Hint.nextState, tab2StaleSubmit.nextState);
    const key = getAttemptKey('g3-fractions-intro', 'g3-frac-c1');
    expect(merged.activeAttemptsByQuestion[key].hintLevelExposed).toBe(1);
    expect(merged.activeAttemptsByQuestion[key].outcome?.outcome).toBe('practice');
    expect(merged.questionRecords['g3-frac-c1'].everHinted).toBe(true);
    expect(merged.questionRecords['g3-frac-c1'].status).toBe('practice');

    // Simultaneous transfer completion across two tabs from stale pre-transfer state awards +60 XP ONCE
    const transferTabA = applyQuestionSubmission(
      merged,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-transfer-1',
        submittedValue: '1/4 of Flatbread A',
        isCorrect: true,
        isTransfer: true,
        currentIndex: 0,
      },
      2000
    );
    const transferTabB = applyQuestionSubmission(
      merged,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-transfer-1',
        submittedValue: '1/4 of Flatbread A',
        isCorrect: true,
        isTransfer: true,
        currentIndex: 0,
      },
      2005
    );

    const mergedTransfer = reconcileCrossTabState(transferTabA.nextState, transferTabB.nextState);
    expect(mergedTransfer.xp).toBe(REWARD_POLICY.INDEPENDENT_EVIDENCE_XP);
    expect(mergedTransfer.conceptRecords['g3-fractions-intro'].evidenceStatus).toBe('independent');

    // Simultaneous finishing of a full unattempted concept across two tabs awards +230 XP ONCE
    const unaidedOutcomes = [
      evaluateQuestionOutcome({
        challengeId: 'k-counting-c1',
        alreadySeenBeforeAttempt: false,
        hintUsed: false,
        hintsUsedCount: 0,
        firstSubmissionCorrect: true,
        firstSubmittedValue: 'Still 6 marbles',
        wrongSubmissions: 0,
        solved: true,
      }),
    ];
    const runTabA = applyTrialCompletion(DEFAULT_PERSISTED_STATE, 'k-counting', unaidedOutcomes, 3000, {
      trialAttemptId: 'trial-a',
    });
    const runTabB = applyTrialCompletion(DEFAULT_PERSISTED_STATE, 'k-counting', unaidedOutcomes, 3005, {
      trialAttemptId: 'trial-b',
    });
    const mergedBothTabs = reconcileCrossTabState(runTabA.nextState, runTabB.nextState);
    const expectedSingleTrialXp =
      REWARD_POLICY.FIRST_COMPLETION_XP +
      3 * REWARD_POLICY.STAR_TIER_UPGRADE_XP +
      REWARD_POLICY.INDEPENDENT_EVIDENCE_XP;
    expect(mergedBothTabs.xp).toBe(expectedSingleTrialXp);

    // Submitting the same trialAttemptId twice is a strict 0-XP no-op
    const duplicateFinish = applyTrialCompletion(
      runTabA.nextState,
      'k-counting',
      unaidedOutcomes,
      3010,
      { trialAttemptId: 'trial-a' }
    );
    expect(duplicateFinish.nextState.xp).toBe(expectedSingleTrialXp);
    expect(duplicateFinish.summary.xpBreakdown.totalXp).toBe(0);
  });

  it('migrates schemaVersion 2 saves without losing XP/stars and keeps Replay clearing active attempts only', () => {
    const v2Save = {
      schemaVersion: 2,
      xp: 140,
      starsByConcept: { 'g3-fractions-intro': 2 },
      completedQuests: {},
      explorerMode: true,
      muted: false,
      cognitiveDepth: 'visual',
      conceptRecords: {
        'g3-fractions-intro': {
          conceptId: 'g3-fractions-intro',
          practiceStars: 2,
          evidenceStatus: 'practice',
          firstCompletionAwarded: true,
          independentBonusAwarded: false,
          assistedCompletions: 1,
          unaidedCompletions: 0,
          legacyMigrated: false,
          transferPassedIds: [],
        },
      },
      questionRecords: {
        'g3-frac-c1': {
          challengeId: 'g3-frac-c1',
          seenCount: 1,
          firstSubmissionCorrect: true,
          lastFirstSubmissionCorrect: true,
          everHinted: true,
          status: 'practice',
        },
      },
    };

    const migrated = migratePersistedState(v2Save);
    expect(migrated.schemaVersion).toBe(3);
    expect(migrated.legacyBaselineXp).toBe(140);
    expect(migrated.xp).toBe(140);

    // Starting a new replay attempt preserves seenCount history while clearing active trial lock
    const hinted = applyHintExposure(
      migrated,
      {
        conceptId: 'g3-fractions-intro',
        challengeId: 'g3-frac-c1',
        hintLevel: 1,
        currentIndex: 0,
      },
      5000
    );
    const replayed = startNewTrialAttempt(hinted.nextState, 'g3-fractions-intro', 5100);
    expect(replayed.activeTrialsByConcept['g3-fractions-intro']).toBeUndefined();
    expect(replayed.questionRecords['g3-frac-c1'].seenCount).toBeGreaterThanOrEqual(1);
    expect(replayed.xp).toBe(140);
  });
});
