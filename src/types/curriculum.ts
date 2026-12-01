export type RealmId =
  | 'dawn-meadow'
  | 'sunstone-forge'
  | 'clockwork-harbor'
  | 'prism-spire'
  | 'horizon-citadel'
  | 'infinity-observatory';

export type CognitiveStageId =
  | 'early-explorers'
  | 'concrete-builders'
  | 'pattern-navigators'
  | 'abstract-architects';

export type MathStrand =
  | 'number-operations'
  | 'algebra-functions'
  | 'geometry-spatial'
  | 'data-probability';

export type CognitiveDepth = 'story' | 'visual' | 'formal';

export type ApproachLens = 'everyday' | 'visual-pattern' | 'math-blueprint';

export type LabType =
  | 'base10-3d'
  | 'polyhedra-3d'
  | 'conics-3d'
  | 'calculus-3d'
  | 'number-line-balance'
  | 'area-array'
  | 'fraction-visual'
  | 'geometry-transform'
  | 'ratio-scale'
  | 'algebra-balance'
  | 'function-graph'
  | 'data-probability'
  | 'unit-circle-wave'
  | 'vector-matrix';

export interface RealmMeta {
  id: RealmId;
  roman: string;
  name: string;
  subtitle: string;
  grades: string;
  stageId: CognitiveStageId;
  color: string;
  glowColor: string;
  description: string;
}

export interface CognitiveStageMeta {
  id: CognitiveStageId;
  name: string;
  grades: string;
  piagetBruner: string;
  pedagogyNote: string;
  accentColor: string;
  defaultRealm: RealmId;
  defaultDepth: CognitiveDepth;
}

export interface ApproachStep {
  heading: string;
  body: string;
  mathTex?: string;
  visualHint: string;
}

export interface ExplanatoryApproach {
  lens: ApproachLens;
  title: string;
  realLifeSetting: string;
  summaryByDepth: Record<CognitiveDepth, string>;
  steps: ApproachStep[];
  keyFormulaTex?: string;
  symbolGuide?: { symbol: string; meaning: string }[];
  misconception?: { myth: string; truth: string };
}

export interface DiscoveryQuest {
  id: string;
  prompt: string;
  hint: string;
  xpReward: number;
}

export interface ChallengeOption {
  label: string;
  mathTex?: string;
  feedback: string;
}

export interface NumericMisconceptionRule {
  value: number;
  tolerance?: number;
  kind: 'additive-scaling' | 'inverted-ratio' | 'other';
  feedback: string;
}

export type InteractiveTargetVisualMode =
  | 'fraction-bar'
  | 'angle-protractor'
  | 'linear-slope'
  | 'volume-box'
  | 'wave-amplitude'
  | 'tangent-slope'
  | 'conic-tilt'
  | 'balance-scale'
  | 'number-line'
  | 'ratio-mixer'
  | 'circle-radius'
  | 'normal-z';

export type Challenge =
  | {
      id: string;
      type: 'scenario-choice';
      title: string;
      prompt: string;
      mathTex?: string;
      options: ChallengeOption[];
      correctIndex: number;
      hints: [string, string];
    }
  | {
      id: string;
      type: 'numeric-input';
      title: string;
      prompt: string;
      mathTex?: string;
      answer: number;
      tolerance?: number;
      unit?: string;
      acceptedStrings?: string[];
      misconceptions?: NumericMisconceptionRule[];
      wrongFeedback?: string;
      hints: [string, string];
      explanation: string;
    }
  | {
      id: string;
      type: 'interactive-target';
      title: string;
      prompt: string;
      sliderLabel: string;
      unit?: string;
      min: number;
      max: number;
      step: number;
      initial: number;
      target: number;
      tolerance: number;
      visualMode: InteractiveTargetVisualMode;
      visualContext?: Record<string, number | string>;
      misconceptions?: NumericMisconceptionRule[];
      wrongFeedback?: string;
      hints: [string, string];
      explanation: string;
    }
  | {
      id: string;
      type: 'step-builder';
      title: string;
      prompt: string;
      mathTex?: string;
      steps: string[];
      hints: [string, string];
      explanation: string;
    };

export interface CrossLink {
  targetId: string;
  label: string;
  explanation: string;
}

export interface ConceptNode {
  id: string;
  title: string;
  shortTitle: string;
  gradeLabel: string;
  gradeOrder: number;
  realmId: RealmId;
  stageId: CognitiveStageId;
  strand: MathStrand;
  tagline: string;
  realWorldHook: string;
  prerequisites: string[];
  crossLinks: CrossLink[];
  approaches: [ExplanatoryApproach, ExplanatoryApproach, ExplanatoryApproach];
  labType: LabType;
  labVariant: string;
  labIntro: string;
  discoveryQuests: DiscoveryQuest[];
  challenges: Challenge[];
  transferChallenges?: Challenge[];
  mapCoord: { col: number; row: number };
}

export type EvidenceStatus = 'none' | 'legacy_practice' | 'practice' | 'independent';

export type QuestionEvidenceStatus = 'practice' | 'independent';

export interface QuestionAttemptOutcome {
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
  outcome: QuestionEvidenceStatus;
}

export interface QuestionHistoryRecord {
  challengeId: string;
  seenCount: number;
  firstSubmissionCorrect: boolean;
  lastFirstSubmissionCorrect: boolean;
  everHinted: boolean;
  status: QuestionEvidenceStatus;
  independentRecordedAt?: number;
  hasSubmitted?: boolean;
  everWrongSubmission?: boolean;
  firstSubmittedValue?: string;
  firstSubmittedAt?: number;
  hintExposedAt?: number;
  firstAttemptId?: string;
  lastAttemptId?: string;
}

export interface ActiveQuestionAttempt {
  attemptId: string;
  trialAttemptId: string;
  conceptId: string;
  challengeId: string;
  isTransfer: boolean;
  startedAt: number;
  updatedAt: number;
  hintLevelExposed: 0 | 1 | 2;
  hintExposedAt?: number;
  firstSubmittedValue?: string;
  firstSubmissionCorrect?: boolean;
  firstSubmittedAt?: number;
  wrongSubmissions: number;
  solved: boolean;
  solvedAt?: number;
  outcome?: QuestionAttemptOutcome;
  alreadySeenBeforeAttempt: boolean;
  selectedOptionIndex?: number;
  lastFeedback?: { ok: boolean; msg: string };
}

export interface ActiveTrialSession {
  attemptId: string;
  conceptId: string;
  startedAt: number;
  updatedAt: number;
  currentIndex: number;
  outcomes: Record<string, QuestionAttemptOutcome>;
  finished: boolean;
  summary?: TrialAttemptSummary;
}

export interface TrialXpBreakdown {
  firstCompletionXp: number;
  starUpgradeXp: number;
  independentEvidenceXp: number;
  repeatPracticeXp: number;
  totalXp: number;
  policyNote: string;
}

export interface TrialAttemptSummary {
  timestamp: number;
  totalQuestions: number;
  firstTryUnaidedCount: number;
  hintedCount: number;
  wrongSubmissions: number;
  alreadySeenCount: number;
  practiceStarsEarned: number;
  qualifiedForIndependent: boolean;
  xpBreakdown: TrialXpBreakdown;
}

export interface ConceptProgressRecord {
  conceptId: string;
  practiceStars: number;
  evidenceStatus: EvidenceStatus;
  firstCompletionAwarded: boolean;
  independentBonusAwarded: boolean;
  assistedCompletions: number;
  unaidedCompletions: number;
  legacyMigrated: boolean;
  transferPassedIds: string[];
  lastAttempt?: TrialAttemptSummary;
}
