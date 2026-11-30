import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PERSISTED_STATE,
  REWARD_POLICY,
  applySingleQuestionOutcome,
  applyTrialCompletion,
  computePracticeStars,
  evaluateQuestionOutcome,
  migratePersistedState,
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
});
