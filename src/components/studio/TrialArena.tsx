import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  Challenge,
  ConceptNode,
  QuestionAttemptOutcome,
  TrialAttemptSummary,
} from '../../types/curriculum';
import { CONCEPT_MAP, LEADS_TO_MAP } from '../../data/curriculumGraph';
import { REALMS } from '../../data/realms';
import { useGameStore } from '../../state/gameStore';
import { getAttemptKey } from '../../state/assessmentModel';
import { MathTex, RichMathText } from '../common/MathTex';
import { EvidenceBadge } from '../common/EvidenceBadge';
import { soundEngine } from '../../audio/soundEngine';
import { triggerBurst } from '../common/ParticleOverlay';

interface TrialArenaProps {
  concept: ConceptNode;
  onSelectConcept: (id: string) => void;
}

function deterministicShuffle(items: string[], seedStr: string): string[] {
  const arr = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.every((v, idx) => v === items[idx]) && arr.length > 1) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

const InteractiveTargetPreview: React.FC<{
  challenge: Extract<Challenge, { type: 'interactive-target' }>;
  value: number;
}> = ({ challenge, value }) => {
  const mode = challenge.visualMode;

  if (mode === 'number-line') {
    const start = Number(challenge.visualContext?.start ?? 0);
    const landed = start > 0 ? start + value : value;
    const maxTick = Math.max(20, challenge.max);
    return (
      <svg viewBox="0 0 360 80" className="w-full rounded-xl border border-slate-800 bg-slate-950/75">
        <line x1="20" y1="50" x2="340" y2="50" stroke="#475569" strokeWidth="3" />
        {[0, 5, 10, 15, 20].map((t) => {
          if (t > maxTick) return null;
          const x = 20 + (t / maxTick) * 320;
          return (
            <g key={t}>
              <line x1={x} y1="42" x2={x} y2="58" stroke="#94A3B8" strokeWidth="2" />
              <text x={x} y="72" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">{t}</text>
            </g>
          );
        })}
        {start > 0 && (
          <circle cx={20 + (start / maxTick) * 320} cy="50" r="5" fill="#94A3B8" />
        )}
        <circle cx={20 + (Math.min(maxTick, landed) / maxTick) * 320} cy="50" r="8" fill="#F5B749" />
      </svg>
    );
  }

  if (mode === 'fraction-bar') {
    const denom = Number(challenge.visualContext?.denom ?? 4);
    const filled = Math.round(value * denom);
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${denom}, minmax(0, 1fr))` }}>
          {Array.from({ length: denom }, (_, i) => (
            <div
              key={i}
              className={`h-10 rounded-lg border ${
                i < filled ? 'border-amber-300 bg-amber-400/75' : 'border-slate-800 bg-slate-900'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'angle-protractor' || mode === 'conic-tilt') {
    const rad = (value * Math.PI) / 180;
    return (
      <svg viewBox="0 0 260 120" className="w-full rounded-xl border border-slate-800 bg-slate-950/75">
        <line x1="40" y1="100" x2="220" y2="100" stroke="#64748B" strokeWidth="2.5" />
        {mode === 'conic-tilt' && (
          <line x1="130" y1="100" x2="195" y2="35" stroke="rgba(56,189,248,0.4)" strokeDasharray="4 4" strokeWidth="2" />
        )}
        <line
          x1="130"
          y1="100"
          x2={130 + Math.cos(-rad) * 80}
          y2={100 + Math.sin(-rad) * 80}
          stroke="#F5B749"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="130" cy="100" r="5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (mode === 'ratio-mixer') {
    const amber = Number(challenge.visualContext?.amber ?? 6);
    const wC = value / (value + amber);
    const wA = amber / (value + amber);
    const col = `rgb(${Math.round(6 * wC + 245 * wA)}, ${Math.round(182 * wC + 158 * wA)}, ${Math.round(212 * wC + 11 * wA)})`;
    return (
      <div className="flex items-center justify-center gap-6 rounded-xl border border-slate-800 bg-slate-950/75 p-4">
        <div className="h-16 w-16 rounded-full border-2 border-white/25" style={{ backgroundColor: col }} />
        <div className="font-mono text-sm font-bold text-slate-200">
          {value} Cyan : {amber} Amber
        </div>
      </div>
    );
  }

  if (mode === 'balance-scale') {
    const coeff = Number(challenge.visualContext?.coeff ?? 2);
    const offset = Number(challenge.visualContext?.offset ?? 3);
    const rhs = Number(challenge.visualContext?.rhs ?? 13);
    const lhs = coeff * value + offset;
    const diff = Math.max(-10, Math.min(10, (rhs - lhs) * 1.2));
    return (
      <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-950/75 p-4">
        <div
          className="flex w-72 justify-between border-b-4 border-amber-400 pb-2 transition-transform"
          style={{ transform: `rotate(${diff}deg)` }}
        >
          <span className="rounded-lg bg-sky-500/20 px-3 py-1 font-mono text-xs font-bold text-sky-200">
            {coeff}({value})+{offset} = {lhs}
          </span>
          <span className="rounded-lg bg-amber-400/20 px-3 py-1 font-mono text-xs font-bold text-amber-200">
            {rhs}
          </span>
        </div>
        <div className="h-0 w-0 border-r-[12px] border-b-[16px] border-l-[12px] border-r-transparent border-b-amber-400 border-l-transparent" />
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-4 text-center">
      <div className="font-mono text-xs text-slate-400">{challenge.sliderLabel}</div>
      <div className="mt-1 font-mono text-2xl font-bold text-amber-300">
        {value} {challenge.unit ?? ''}
      </div>
    </div>
  );
};

export const TrialArena: React.FC<TrialArenaProps> = ({ concept, onSelectConcept }) => {
  const {
    questionRecords,
    activeAttemptsByQuestion,
    activeTrialsByConcept,
    getConceptRecord,
    recordHintExposure,
    recordSubmissionAttempt,
    advanceTrialStep,
    startNewTrialAttempt,
    recordTrialCompletion,
  } = useGameStore();

  const challenges = concept.challenges;
  const conceptRecord = getConceptRecord(concept.id);
  const activeTrial = activeTrialsByConcept[concept.id];

  const [idx, setIdx] = useState<number>(() => {
    const saved = activeTrialsByConcept[concept.id];
    if (saved && !saved.finished) {
      return Math.min(challenges.length - 1, Math.max(0, saved.currentIndex));
    }
    return 0;
  });
  const [activeTransfer, setActiveTransfer] = useState<Challenge | null>(null);

  const activeChallenge: Challenge = activeTransfer ?? challenges[idx];
  const isTransferMode = activeTransfer !== null;
  const activeAttemptKey = activeChallenge ? getAttemptKey(concept.id, activeChallenge.id) : '';
  const persistedAttempt = activeAttemptKey ? activeAttemptsByQuestion[activeAttemptKey] : undefined;

  const [selectedOpt, setSelectedOpt] = useState<number | null>(
    () => persistedAttempt?.selectedOptionIndex ?? null
  );
  const [numInput, setNumInput] = useState('');
  const [sliderVal, setSliderVal] = useState<number>(() =>
    activeChallenge?.type === 'interactive-target' ? activeChallenge.initial : 0
  );
  const [pickedSteps, setPickedSteps] = useState<string[]>([]);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(
    () => persistedAttempt?.hintLevelExposed ?? 0
  );
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(
    () => persistedAttempt?.lastFeedback ?? null
  );
  const [solvedCurrent, setSolvedCurrent] = useState<boolean>(
    () => persistedAttempt?.solved ?? false
  );
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState<number>(
    () => persistedAttempt?.wrongSubmissions ?? 0
  );
  const [streak, setStreak] = useState(0);

  const [alreadySeenCurrent, setAlreadySeenCurrent] = useState<boolean>(() =>
    persistedAttempt
      ? persistedAttempt.alreadySeenBeforeAttempt
      : activeChallenge
        ? (questionRecords[activeChallenge.id]?.seenCount ?? 0) > 0
        : false
  );
  const [currentOutcome, setCurrentOutcome] = useState<QuestionAttemptOutcome | null>(
    () => persistedAttempt?.outcome ?? null
  );
  const [trialOutcomes, setTrialOutcomes] = useState<QuestionAttemptOutcome[]>(() =>
    activeTrial ? Object.values(activeTrial.outcomes) : []
  );
  const [trialSummary, setTrialSummary] = useState<TrialAttemptSummary | null>(
    () => (activeTrial?.finished ? activeTrial.summary ?? null : null)
  );
  const [finished, setFinished] = useState<boolean>(() => Boolean(activeTrial?.finished));

  const [transferResultBanner, setTransferResultBanner] = useState<{
    status: 'independent' | 'practice';
    xpAwarded: number;
  } | null>(null);

  const finishingRef = useRef(false);
  const hydratedContextRef = useRef('');
  const questionRecordsRef = useRef(questionRecords);
  questionRecordsRef.current = questionRecords;

  const realmColor = REALMS[concept.realmId].color;

  // Next unseen transfer challenge (if any)
  const nextUnseenTransfer = useMemo(() => {
    const pool = concept.transferChallenges ?? [];
    return pool.find((ch) => (questionRecords[ch.id]?.seenCount ?? 0) === 0) ?? null;
  }, [concept.transferChallenges, questionRecords]);

  // Reset trial-level view state only when switching to a different concept
  const prevConceptIdRef = useRef(concept.id);
  useEffect(() => {
    if (prevConceptIdRef.current === concept.id) return;
    prevConceptIdRef.current = concept.id;
    finishingRef.current = false;
    setActiveTransfer(null);
    setTransferResultBanner(null);

    const saved = activeTrialsByConcept[concept.id];
    if (saved) {
      setIdx(saved.finished ? challenges.length - 1 : Math.min(challenges.length - 1, Math.max(0, saved.currentIndex)));
      setTrialOutcomes(Object.values(saved.outcomes));
      setTrialSummary(saved.finished ? saved.summary ?? null : null);
      setFinished(Boolean(saved.finished));
    } else {
      setIdx(0);
      setTrialOutcomes([]);
      setTrialSummary(null);
      setFinished(false);
    }
    setStreak(0);
  }, [concept.id, challenges.length, activeTrialsByConcept]);

  // Hydrate per-question state from persisted active attempts WITHOUT writing anything on mount/read
  useEffect(() => {
    if (!activeChallenge) return;
    const contextKey = `${concept.id}::${activeChallenge.id}::${activeTrial?.attemptId ?? 'fresh'}`;
    if (hydratedContextRef.current !== contextKey) {
      hydratedContextRef.current = contextKey;
      const attempt = persistedAttempt;
      const priorSeen = attempt
        ? attempt.alreadySeenBeforeAttempt
        : (questionRecordsRef.current[activeChallenge.id]?.seenCount ?? 0) > 0;

      setAlreadySeenCurrent(priorSeen);
      setSelectedOpt(attempt?.selectedOptionIndex ?? null);
      setNumInput('');
      setPickedSteps([]);
      setHintLevel(attempt?.hintLevelExposed ?? 0);
      setFeedback(attempt?.lastFeedback ?? null);
      setSolvedCurrent(attempt?.solved ?? false);
      setMistakesOnCurrent(attempt?.wrongSubmissions ?? 0);
      setCurrentOutcome(attempt?.outcome ?? null);
      setTransferResultBanner(
        isTransferMode && attempt?.solved && attempt.outcome
          ? {
              status: attempt.outcome.outcome,
              xpAwarded: 0,
            }
          : null
      );
      if (activeChallenge.type === 'interactive-target') {
        setSliderVal(activeChallenge.initial);
      }
      return;
    }

    // Same question active: monotonically sync any cross-tab updates (hint, wrong attempt, solve)
    if (persistedAttempt) {
      setHintLevel((h) => (persistedAttempt.hintLevelExposed > h ? persistedAttempt.hintLevelExposed : h));
      setMistakesOnCurrent((m) =>
        persistedAttempt.wrongSubmissions > m ? persistedAttempt.wrongSubmissions : m
      );
      if (persistedAttempt.alreadySeenBeforeAttempt) {
        setAlreadySeenCurrent(true);
      }
      if (persistedAttempt.selectedOptionIndex !== undefined) {
        setSelectedOpt((prev) => (prev === null ? persistedAttempt.selectedOptionIndex! : prev));
      }
      if (persistedAttempt.lastFeedback) {
        setFeedback((prev) => prev ?? persistedAttempt.lastFeedback!);
      }
      if (persistedAttempt.solved) {
        setSolvedCurrent(true);
        if (persistedAttempt.outcome) {
          setCurrentOutcome(persistedAttempt.outcome);
        }
        if (persistedAttempt.lastFeedback) {
          setFeedback(persistedAttempt.lastFeedback);
        }
      }
    }
  }, [
    concept.id,
    activeChallenge?.id,
    activeTrial?.attemptId,
    persistedAttempt,
    persistedAttempt?.updatedAt,
    isTransferMode,
  ]);

  // Synchronize trial-level completion / outcomes across browser tabs
  useEffect(() => {
    if (!activeTrial) return;
    const values = Object.values(activeTrial.outcomes);
    if (values.length > 0) {
      setTrialOutcomes(values);
    }
    if (activeTrial.finished && !finished) {
      setFinished(true);
      if (activeTrial.summary) {
        setTrialSummary(activeTrial.summary);
      }
    } else if (!activeTrial.finished && activeTrial.currentIndex > idx) {
      setIdx(Math.min(challenges.length - 1, activeTrial.currentIndex));
    }
  }, [activeTrial, activeTrial?.updatedAt, challenges.length, finished, idx]);

  const shuffledSteps = useMemo(() => {
    if (activeChallenge?.type !== 'step-builder') return [];
    return deterministicShuffle(activeChallenge.steps, `${concept.id}-${activeChallenge.id}`);
  }, [concept.id, activeChallenge]);

  const startFreshTransfer = (transfer: Challenge) => {
    soundEngine.playClick();
    setActiveTransfer(transfer);
  };

  const handleRevealHint = () => {
    if (solvedCurrent || isTransferMode) return;
    soundEngine.playClick();
    const nextLevel: 1 | 2 = hintLevel < 2 ? ((hintLevel + 1) as 1 | 2) : 2;
    const { attempt } = recordHintExposure({
      conceptId: concept.id,
      challengeId: activeChallenge.id,
      hintLevel: nextLevel,
      currentIndex: idx,
      isTransfer: false,
      trialAttemptId: activeTrial?.finished ? undefined : activeTrial?.attemptId,
      questionAttemptId: persistedAttempt?.solved ? undefined : persistedAttempt?.attemptId,
    });
    setHintLevel(attempt.hintLevelExposed);
    setAlreadySeenCurrent(attempt.alreadySeenBeforeAttempt);
  };

  const submitAnswer = (
    submittedDisplay: string,
    isCorrect: boolean,
    feedbackMsg: string,
    selectedOptionIndex?: number
  ) => {
    if (solvedCurrent) return;

    const { attempt, outcome, xpAwarded, newlyIndependent } = recordSubmissionAttempt({
      conceptId: concept.id,
      challengeId: activeChallenge.id,
      submittedValue: submittedDisplay,
      isCorrect,
      isTransfer: isTransferMode,
      currentIndex: idx,
      feedbackMsg,
      selectedOptionIndex,
      trialAttemptId: activeTrial?.finished ? undefined : activeTrial?.attemptId,
      questionAttemptId: persistedAttempt?.solved ? undefined : persistedAttempt?.attemptId,
    });

    setHintLevel(attempt.hintLevelExposed);
    setMistakesOnCurrent(attempt.wrongSubmissions);
    setAlreadySeenCurrent(attempt.alreadySeenBeforeAttempt);
    if (attempt.selectedOptionIndex !== undefined) {
      setSelectedOpt(attempt.selectedOptionIndex);
    }
    if (attempt.lastFeedback) {
      setFeedback(attempt.lastFeedback);
    }

    if (attempt.solved && outcome) {
      const nextStreak = attempt.wrongSubmissions === 0 ? streak + 1 : 0;
      setStreak(nextStreak);
      setSolvedCurrent(true);
      setCurrentOutcome(outcome);

      if (isTransferMode) {
        setTransferResultBanner({
          status: outcome.outcome,
          xpAwarded,
        });
        if (newlyIndependent) {
          soundEngine.playMasteryFanfare();
          triggerBurst('#34D399', 48);
        } else {
          soundEngine.playCorrect(Math.max(1, nextStreak));
          triggerBurst(realmColor, 26);
        }
      } else {
        setTrialOutcomes((prev) => [
          ...prev.filter((o) => o.challengeId !== outcome.challengeId),
          outcome,
        ]);
        soundEngine.playCorrect(Math.max(1, nextStreak));
        triggerBurst(realmColor, 26);
      }
    } else {
      setStreak(0);
      soundEngine.playWrong();
    }
  };

  const handleChoice = (optIdx: number) => {
    if (solvedCurrent || activeChallenge.type !== 'scenario-choice') return;
    const opt = activeChallenge.options[optIdx];
    const ok = optIdx === activeChallenge.correctIndex;
    setSelectedOpt(optIdx);
    setFeedback({ ok, msg: opt.feedback });
    submitAnswer(opt.label, ok, opt.feedback, optIdx);
  };

  const handleNumericSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (solvedCurrent || activeChallenge.type !== 'numeric-input') return;
    const cleaned = numInput.trim().replace(/,/g, '');
    const parsed = Number(cleaned);
    const tol = activeChallenge.tolerance ?? 0.01;
    const ok =
      cleaned !== '' && Number.isFinite(parsed) && Math.abs(parsed - activeChallenge.answer) <= tol;
    const msg = ok
      ? activeChallenge.explanation
      : 'Not quite! Check your steps or reveal a Hint below.';
    setFeedback({ ok, msg });
    submitAnswer(cleaned, ok, msg);
  };

  const handleInteractiveSubmit = () => {
    if (solvedCurrent || activeChallenge.type !== 'interactive-target') return;
    const ok = Math.abs(sliderVal - activeChallenge.target) <= activeChallenge.tolerance;
    const dir = sliderVal < activeChallenge.target ? 'higher' : 'lower';
    const msg = ok
      ? activeChallenge.explanation
      : `Close! Try aiming slightly ${dir} toward the target.`;
    setFeedback({ ok, msg });
    submitAnswer(String(sliderVal), ok, msg);
  };

  const handlePickStep = (stepText: string) => {
    if (solvedCurrent || activeChallenge.type !== 'step-builder') return;
    if (pickedSteps.includes(stepText)) return;
    const nextPicked = [...pickedSteps, stepText];
    setPickedSteps(nextPicked);
    if (nextPicked.length === activeChallenge.steps.length) {
      const ok = nextPicked.every((s, i) => s === activeChallenge.steps[i]);
      const msg = ok
        ? activeChallenge.explanation
        : 'That order doesn’t quite flow logically—click "Clear Order" and try again!';
      setFeedback({ ok, msg });
      submitAnswer(nextPicked.join(' -> '), ok, msg);
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (isTransferMode) {
      setActiveTransfer(null);
      return;
    }

    if (idx + 1 < challenges.length) {
      const nextIdx = idx + 1;
      advanceTrialStep(concept.id, nextIdx);
      setIdx(nextIdx);
    } else {
      if (finishingRef.current || finished) return;
      finishingRef.current = true;

      const byChallenge = new Map<string, QuestionAttemptOutcome>();
      if (activeTrial && !activeTrial.finished) {
        for (const o of Object.values(activeTrial.outcomes)) {
          byChallenge.set(o.challengeId, o);
        }
      }
      for (const o of trialOutcomes) {
        byChallenge.set(o.challengeId, o);
      }
      if (currentOutcome) {
        byChallenge.set(currentOutcome.challengeId, currentOutcome);
      }

      const finalOutcomes = challenges
        .map((ch) => byChallenge.get(ch.id))
        .filter((o): o is QuestionAttemptOutcome => Boolean(o));

      const summary = recordTrialCompletion(concept.id, finalOutcomes, {
        questionAlreadyRecorded: true,
        trialAttemptId: activeTrial?.finished ? undefined : activeTrial?.attemptId,
      });
      setTrialSummary(summary);
      soundEngine.playMasteryFanfare();
      triggerBurst(summary.qualifiedForIndependent ? '#34D399' : realmColor, 70);
      setFinished(true);
    }
  };

  const handleReplayTrial = () => {
    soundEngine.playClick();
    finishingRef.current = false;
    hydratedContextRef.current = '';
    startNewTrialAttempt(concept.id);
    setIdx(0);
    setStreak(0);
    setSelectedOpt(null);
    setNumInput('');
    setPickedSteps([]);
    setHintLevel(0);
    setFeedback(null);
    setSolvedCurrent(false);
    setMistakesOnCurrent(0);
    setCurrentOutcome(null);
    setTrialOutcomes([]);
    setTrialSummary(null);
    setFinished(false);
    setActiveTransfer(null);
    setTransferResultBanner(null);
  };

  if (finished && !isTransferMode) {
    const summary = trialSummary ?? activeTrial?.summary ?? conceptRecord.lastAttempt;
    const practiceStars = summary?.practiceStarsEarned ?? conceptRecord.practiceStars;
    const qualified = summary?.qualifiedForIndependent ?? false;
    const leadsTo = LEADS_TO_MAP[concept.id] ?? [];

    return (
      <div className="glass-panel animate-pop-in mx-auto max-w-2xl rounded-3xl p-7 text-center">
        <div
          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ring-1 ${
            qualified
              ? 'bg-emerald-500/20 ring-emerald-400/50'
              : 'bg-sky-500/20 ring-sky-400/50'
          }`}
        >
          {qualified ? (
            <Trophy className="h-8 w-8 text-emerald-300" />
          ) : (
            <Award className="h-8 w-8 text-sky-300" />
          )}
        </div>

        <div className="mt-3 flex justify-center">
          <EvidenceBadge status={conceptRecord.evidenceStatus} />
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold text-white" data-testid="trial-summary-heading">
          {qualified
            ? `Independent Mastery Verified: ${concept.title}!`
            : `Practice Complete: ${concept.title}`}
        </h3>

        {/* Practice Stars Display */}
        <div className="mt-3 flex flex-col items-center gap-1">
          <div className="flex justify-center gap-2" aria-label={`${practiceStars} of 3 Practice Stars`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`h-8 w-8 ${
                  n <= practiceStars ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-xs font-semibold text-slate-300">
            Practice Stars: {practiceStars} / 3
          </span>
        </div>

        {/* Attempt Breakdown */}
        {summary && (
          <div className="mt-5 grid grid-cols-2 gap-2.5 text-left text-xs sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
              <div className="text-slate-400">First-Try Unaided</div>
              <div className="mt-1 font-mono text-base font-bold text-white">
                {summary.firstTryUnaidedCount} / {summary.totalQuestions}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
              <div className="text-slate-400">Hints Used</div>
              <div className="mt-1 font-mono text-base font-bold text-amber-300" data-testid="trial-hints-used">
                {summary.hintedCount}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
              <div className="text-slate-400">Wrong Attempts</div>
              <div className="mt-1 font-mono text-base font-bold text-rose-300" data-testid="trial-wrong-attempts">
                {summary.wrongSubmissions}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
              <div className="text-slate-400">XP Awarded</div>
              <div className="mt-1 font-mono text-base font-bold text-emerald-300" data-testid="trial-xp-earned">
                +{summary.xpBreakdown.totalXp} XP
              </div>
            </div>
          </div>
        )}

        {/* XP & Replay Policy Explanation */}
        {summary && (
          <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-2.5 text-left text-xs text-slate-300">
            <div>{summary.xpBreakdown.policyNote}</div>
            <div className="mt-1 flex flex-wrap gap-3 font-mono text-[11px] text-slate-400">
              <span>First Completion: +{summary.xpBreakdown.firstCompletionXp}</span>
              <span>Star Upgrade: +{summary.xpBreakdown.starUpgradeXp}</span>
              <span>Independent Bonus: +{summary.xpBreakdown.independentEvidenceXp}</span>
              <span>Repeat Practice: +{summary.xpBreakdown.repeatPracticeXp}</span>
            </div>
          </div>
        )}

        {/* Offer Fresh Unhinted Transfer Check if still only Practice */}
        {conceptRecord.evidenceStatus !== 'independent' && nextUnseenTransfer && (
          <div className="mt-5 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-emerald-300 uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  Prove Independent Transfer (Unaided)
                </div>
                <p className="mt-1 text-xs text-slate-200">
                  Solve one fresh, unseen comparison on your first try with zero hints to upgrade{' '}
                  <strong>Practice</strong> to <strong>Independent Evidence</strong> (+60 XP one-time bonus).
                </p>
              </div>
              <button
                onClick={() => startFreshTransfer(nextUnseenTransfer)}
                className="shrink-0 rounded-xl bg-emerald-400 px-4 py-2 font-display text-xs font-bold text-slate-950 transition hover:bg-emerald-300"
              >
                Try Fresh Unaided Comparison →
              </button>
            </div>
          </div>
        )}

        {leadsTo.length > 0 && (
          <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/75 p-4 text-left">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Ready to Explore Next
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {leadsTo.map((nid) => {
                const next = CONCEPT_MAP[nid];
                if (!next) return null;
                return (
                  <button
                    key={nid}
                    onClick={() => {
                      soundEngine.playClick();
                      onSelectConcept(nid);
                    }}
                    className="flex items-center justify-between rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-left transition hover:bg-amber-400/20"
                  >
                    <div>
                      <div className="font-mono text-[10px] text-amber-300">{next.gradeLabel}</div>
                      <div className="font-display text-sm font-bold text-white">{next.shortTitle}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-amber-300" />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          onClick={handleReplayTrial}
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Replay Practice Trial
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Progress & Evidence Header */}
      <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          {isTransferMode ? (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-xs font-bold text-emerald-200">
              <ShieldCheck className="h-3.5 w-3.5" />
              Fresh Transfer Check (Unaided · No Hints)
            </span>
          ) : (
            <>
              <span className="font-mono text-xs font-bold text-slate-400">
                Challenge {idx + 1} / {challenges.length}
              </span>
              <div className="flex gap-1.5">
                {challenges.map((ch, i) => (
                  <span
                    key={ch.id}
                    className={`h-2.5 w-7 rounded-full transition ${
                      i < idx
                        ? 'bg-emerald-400'
                        : i === idx
                          ? 'bg-amber-400'
                          : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <EvidenceBadge status={conceptRecord.evidenceStatus} compact showUnattempted />
          <span className="flex items-center gap-1 rounded-lg bg-amber-400/15 px-2.5 py-1 text-amber-300">
            <Flame className="h-3.5 w-3.5" />
            Streak: {streak}
          </span>
        </div>
      </div>

      {/* Challenge Card */}
      <div className="glass-panel space-y-5 rounded-3xl p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-300 uppercase">
              {isTransferMode ? 'unaided transfer' : activeChallenge.type.replace('-', ' ')}
            </span>
            {!isTransferMode && hintLevel > 0 && (
              <span
                data-testid="attempt-status-pill"
                className="rounded-md border border-sky-400/40 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-200"
              >
                Hint Used · Practice Mode
              </span>
            )}
            {!isTransferMode && hintLevel === 0 && mistakesOnCurrent > 0 && (
              <span
                data-testid="attempt-status-pill"
                className="rounded-md border border-rose-400/40 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-200"
              >
                Prior Attempt Recorded · Practice Mode
              </span>
            )}
            {!isTransferMode && hintLevel === 0 && mistakesOnCurrent === 0 && alreadySeenCurrent && (
              <span
                data-testid="attempt-status-pill"
                className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300"
              >
                Previously Seen (Practice Only)
              </span>
            )}
          </div>
          <h3 className="mt-2 font-display text-xl font-bold text-white">{activeChallenge.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-slate-200">
            <RichMathText text={activeChallenge.prompt} />
          </p>
          {'mathTex' in activeChallenge && activeChallenge.mathTex && (
            <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-center text-amber-200">
              <MathTex tex={activeChallenge.mathTex} display />
            </div>
          )}
        </div>

        {/* Mechanic 1: Scenario Choice */}
        {activeChallenge.type === 'scenario-choice' && (
          <div className="grid gap-2.5">
            {activeChallenge.options.map((opt, optIdx) => {
              const isSelected = selectedOpt === optIdx;
              const isRight = solvedCurrent && optIdx === activeChallenge.correctIndex;
              const isWrong = isSelected && optIdx !== activeChallenge.correctIndex && !solvedCurrent;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleChoice(optIdx)}
                  className={`flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isRight
                      ? 'border-emerald-400 bg-emerald-500/20 text-white'
                      : isWrong
                        ? 'border-rose-400 bg-rose-500/15 text-rose-100'
                        : 'border-slate-800 bg-slate-900/70 text-slate-200 hover:border-amber-400/50 hover:bg-slate-900'
                  }`}
                >
                  <span>
                    <RichMathText text={opt.label} />
                  </span>
                  {isRight && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />}
                  {isWrong && <XCircle className="h-5 w-5 shrink-0 text-rose-400" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Mechanic 2: Numeric Input */}
        {activeChallenge.type === 'numeric-input' && (
          <form onSubmit={handleNumericSubmit} className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              inputMode="decimal"
              aria-label="Numeric answer"
              value={numInput}
              onChange={(e) => setNumInput(e.target.value)}
              disabled={solvedCurrent}
              placeholder="Type your answer..."
              className="min-w-[200px] flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-base text-white outline-none focus:border-amber-400"
            />
            {activeChallenge.unit && (
              <span className="rounded-lg bg-slate-900 px-3 py-2 font-mono text-sm font-bold text-slate-300">
                {activeChallenge.unit}
              </span>
            )}
            <button
              type="submit"
              disabled={solvedCurrent || !numInput.trim()}
              className="rounded-xl bg-amber-400 px-6 py-3 font-display text-sm font-bold text-slate-950 transition hover:bg-amber-300 disabled:opacity-40"
            >
              Check Answer
            </button>
          </form>
        )}

        {/* Mechanic 3: Interactive Target */}
        {activeChallenge.type === 'interactive-target' && (
          <div className="space-y-4">
            <InteractiveTargetPreview challenge={activeChallenge} value={sliderVal} />
            <label className="block space-y-1.5 text-xs">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>{activeChallenge.sliderLabel}</span>
                <span className="font-mono text-amber-300">
                  {sliderVal} {activeChallenge.unit ?? ''}
                </span>
              </div>
              <input
                type="range"
                min={activeChallenge.min}
                max={activeChallenge.max}
                step={activeChallenge.step}
                value={sliderVal}
                disabled={solvedCurrent}
                onChange={(e) => setSliderVal(Number(e.target.value))}
                className="w-full"
              />
            </label>
            <button
              onClick={handleInteractiveSubmit}
              disabled={solvedCurrent}
              className="rounded-xl bg-amber-400 px-6 py-2.5 font-display text-sm font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-40"
            >
              Lock In Setting
            </button>
          </div>
        )}

        {/* Mechanic 4: Step Builder */}
        {activeChallenge.type === 'step-builder' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span>
                  Click steps in logical order ({pickedSteps.length}/{activeChallenge.steps.length}):
                </span>
                {!solvedCurrent && pickedSteps.length > 0 && (
                  <button
                    onClick={() => {
                      soundEngine.playClick();
                      setPickedSteps([]);
                      setFeedback(null);
                    }}
                    className="text-sky-300 hover:underline"
                  >
                    Clear Order
                  </button>
                )}
              </div>
              <div className="grid gap-2">
                {shuffledSteps.map((st, sIdx) => {
                  const chosenPos = pickedSteps.indexOf(st);
                  return (
                    <button
                      key={sIdx}
                      onClick={() => handlePickStep(st)}
                      disabled={chosenPos !== -1 || solvedCurrent}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                        chosenPos !== -1
                          ? 'border-sky-400/50 bg-sky-500/15 text-white'
                          : 'border-slate-800 bg-slate-900/70 text-slate-200 hover:border-amber-400/50'
                      }`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-600 font-mono text-xs font-bold">
                        {chosenPos !== -1 ? chosenPos + 1 : '?'}
                      </span>
                      <span>{st}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`animate-pop-in space-y-3 rounded-2xl border p-4 ${
              feedback.ok
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
                : 'border-rose-400/40 bg-rose-500/15 text-rose-100'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-sm">
                {feedback.ok ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                )}
                <div className="space-y-1">
                  <div>
                    <RichMathText text={feedback.msg} />
                  </div>
                  {solvedCurrent && currentOutcome && !isTransferMode && (
                    <div
                      data-testid="question-outcome-tag"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/60 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200"
                    >
                      {currentOutcome.outcome === 'independent'
                        ? 'Recorded: First-try unaided (eligible for Independent Evidence)'
                        : 'Recorded as Practice (assisted or corrected)'}
                    </div>
                  )}
                  {solvedCurrent && transferResultBanner && (
                    <div
                      data-testid="transfer-outcome-tag"
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200"
                    >
                      {transferResultBanner.status === 'independent'
                        ? `Independent Evidence Verified${
                            transferResultBanner.xpAwarded > 0
                              ? ` (+${transferResultBanner.xpAwarded} XP bonus)`
                              : ' (one-time bonus already claimed)'
                          }`
                        : 'Recorded as Practice (retry or correction on transfer check)'}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {solvedCurrent &&
                  !isTransferMode &&
                  currentOutcome?.outcome === 'practice' &&
                  nextUnseenTransfer &&
                  conceptRecord.evidenceStatus !== 'independent' && (
                    <button
                      onClick={() => startFreshTransfer(nextUnseenTransfer)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300/60 bg-emerald-950/60 px-3.5 py-2 font-display text-xs font-bold text-emerald-200 hover:bg-emerald-900/70"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Try Fresh Unaided Comparison
                    </button>
                  )}

                {solvedCurrent && (
                  <button
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 font-display text-xs font-bold text-slate-950 hover:bg-emerald-300"
                  >
                    {isTransferMode
                      ? finished
                        ? 'Back to Trial Summary'
                        : 'Return to Trial'
                      : idx + 1 < challenges.length
                        ? 'Next Challenge'
                        : 'Finish Trial'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 2-Tier Hint Lantern (hidden on Unaided Transfer Checks) */}
        {!solvedCurrent && !isTransferMode && (
          <div className="border-t border-slate-800/80 pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleRevealHint}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  {hintLevel === 0
                    ? 'Need a Hint? (Visual Clue)'
                    : hintLevel === 1
                      ? 'Reveal Step-by-Step Hint'
                      : 'All Hints Shown'}
                </button>
                {(hintLevel > 0 || mistakesOnCurrent > 0 || alreadySeenCurrent) &&
                  nextUnseenTransfer &&
                  conceptRecord.evidenceStatus !== 'independent' && (
                    <button
                      onClick={() => startFreshTransfer(nextUnseenTransfer)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
                    >
                      <ShieldCheck className="h-3 w-3" />
                      Switch to Fresh Unseen Item
                    </button>
                  )}
              </div>
              {mistakesOnCurrent > 0 && (
                <span className="text-[11px] text-slate-400">
                  Take your time—every mistake sharpens intuition!
                </span>
              )}
            </div>
            {hintLevel >= 1 && (
              <div className="mt-2 space-y-1.5 rounded-xl border border-sky-400/25 bg-sky-500/10 p-3 text-xs text-sky-100">
                <div>
                  <strong>Hint 1:</strong> <RichMathText text={activeChallenge.hints[0]} />
                </div>
                {hintLevel >= 2 && (
                  <div>
                    <strong>Hint 2:</strong> <RichMathText text={activeChallenge.hints[1]} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
