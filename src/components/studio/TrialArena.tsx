import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import { Challenge, ConceptNode } from '../../types/curriculum';
import { CONCEPT_MAP, LEADS_TO_MAP } from '../../data/curriculumGraph';
import { REALMS } from '../../data/realms';
import { useGameStore } from '../../state/gameStore';
import { MathTex, RichMathText } from '../common/MathTex';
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
  // Ensure shuffled differs from original if possible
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

  // Generic live gauge for linear-slope, wave-amplitude, tangent-slope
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
  const { recordTrialResult } = useGameStore();
  const challenges = concept.challenges;
  const [idx, setIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [numInput, setNumInput] = useState('');
  const [sliderVal, setSliderVal] = useState<number>(0);
  const [pickedSteps, setPickedSteps] = useState<string[]>([]);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [mistakesOnCurrent, setMistakesOnCurrent] = useState(0);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = challenges[idx];
  const realmColor = REALMS[concept.realmId].color;

  // Reset per-challenge state whenever concept or idx changes
  useEffect(() => {
    setSelectedOpt(null);
    setNumInput('');
    setPickedSteps([]);
    setHintLevel(0);
    setFeedback(null);
    setSolvedCurrent(false);
    setMistakesOnCurrent(0);
    if (current?.type === 'interactive-target') {
      setSliderVal(current.initial);
    }
  }, [concept.id, idx, current]);

  // Reset entire trial if concept changes
  useEffect(() => {
    setIdx(0);
    setTotalMistakes(0);
    setStreak(0);
    setFinished(false);
  }, [concept.id]);

  const shuffledSteps = useMemo(() => {
    if (current?.type !== 'step-builder') return [];
    return deterministicShuffle(current.steps, `${concept.id}-${current.id}`);
  }, [concept.id, current]);

  const markCorrect = (msg: string) => {
    const nextStreak = streak + 1;
    setStreak(nextStreak);
    setSolvedCurrent(true);
    setFeedback({ ok: true, msg });
    soundEngine.playCorrect(nextStreak);
    triggerBurst(realmColor, 26);
  };

  const markWrong = (msg: string) => {
    setStreak(0);
    setMistakesOnCurrent((m) => m + 1);
    setTotalMistakes((m) => m + 1);
    setFeedback({ ok: false, msg });
    soundEngine.playWrong();
  };

  const handleChoice = (optIdx: number) => {
    if (solvedCurrent || current.type !== 'scenario-choice') return;
    setSelectedOpt(optIdx);
    const opt = current.options[optIdx];
    if (optIdx === current.correctIndex) {
      markCorrect(opt.feedback);
    } else {
      markWrong(opt.feedback);
    }
  };

  const handleNumericSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (solvedCurrent || current.type !== 'numeric-input') return;
    const cleaned = numInput.trim().replace(/,/g, '');
    const parsed = Number(cleaned);
    const tol = current.tolerance ?? 0.01;
    if (cleaned !== '' && Number.isFinite(parsed) && Math.abs(parsed - current.answer) <= tol) {
      markCorrect(current.explanation);
    } else {
      markWrong('Not quite! Check your steps or reveal a Hint below.');
    }
  };

  const handleInteractiveSubmit = () => {
    if (solvedCurrent || current.type !== 'interactive-target') return;
    if (Math.abs(sliderVal - current.target) <= current.tolerance) {
      markCorrect(current.explanation);
    } else {
      const dir = sliderVal < current.target ? 'higher' : 'lower';
      markWrong(`Close! Try aiming slightly ${dir} toward the target.`);
    }
  };

  const handlePickStep = (stepText: string) => {
    if (solvedCurrent || current.type !== 'step-builder') return;
    if (pickedSteps.includes(stepText)) return;
    const nextPicked = [...pickedSteps, stepText];
    setPickedSteps(nextPicked);
    if (nextPicked.length === current.steps.length) {
      const allMatch = nextPicked.every((s, i) => s === current.steps[i]);
      if (allMatch) {
        markCorrect(current.explanation);
      } else {
        markWrong('That order doesn’t quite flow logically—click "Clear Order" and try again!');
      }
    }
  };

  const handleNext = () => {
    soundEngine.playClick();
    if (idx + 1 < challenges.length) {
      setIdx((i) => i + 1);
    } else {
      const stars = totalMistakes === 0 ? 3 : totalMistakes <= 2 ? 2 : 1;
      const xpEarned = 80 + stars * 30;
      recordTrialResult(concept.id, stars, xpEarned);
      soundEngine.playMasteryFanfare();
      triggerBurst(realmColor, 70);
      setFinished(true);
    }
  };

  if (finished) {
    const stars = totalMistakes === 0 ? 3 : totalMistakes <= 2 ? 2 : 1;
    const leadsTo = LEADS_TO_MAP[concept.id] ?? [];

    return (
      <div className="glass-panel animate-pop-in mx-auto max-w-2xl rounded-3xl p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-400/20 ring-1 ring-amber-400/50">
          <Trophy className="h-8 w-8 text-amber-300" />
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-white">
          Trial Mastered: {concept.title}!
        </h3>
        <div className="mt-3 flex justify-center gap-2">
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              className={`h-8 w-8 ${
                n <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
              }`}
            />
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-300">
          You completed all {challenges.length} challenges with {totalMistakes} missteps and earned{' '}
          <strong className="font-mono text-amber-300">+{80 + stars * 30} XP</strong>!
        </p>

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
          onClick={() => {
            soundEngine.playClick();
            setIdx(0);
            setTotalMistakes(0);
            setStreak(0);
            setFinished(false);
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-200 hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Replay Trial for 3★
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Progress & Streak Header */}
      <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl px-5 py-3.5">
        <div className="flex items-center gap-2">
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
        </div>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="flex items-center gap-1 rounded-lg bg-amber-400/15 px-2.5 py-1 text-amber-300">
            <Flame className="h-3.5 w-3.5" />
            Streak: {streak}
          </span>
        </div>
      </div>

      {/* Challenge Card */}
      <div className="glass-panel space-y-5 rounded-3xl p-6">
        <div>
          <span className="rounded-md bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-sky-300 uppercase">
            {current.type.replace('-', ' ')}
          </span>
          <h3 className="mt-2 font-display text-xl font-bold text-white">{current.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-slate-200">
            <RichMathText text={current.prompt} />
          </p>
          {'mathTex' in current && current.mathTex && (
            <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-center text-amber-200">
              <MathTex tex={current.mathTex} display />
            </div>
          )}
        </div>

        {/* Mechanic 1: Scenario Choice */}
        {current.type === 'scenario-choice' && (
          <div className="grid gap-2.5">
            {current.options.map((opt, optIdx) => {
              const isSelected = selectedOpt === optIdx;
              const isRight = solvedCurrent && optIdx === current.correctIndex;
              const isWrong = isSelected && optIdx !== current.correctIndex && !solvedCurrent;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleChoice(optIdx)}
                  className={`flex items-center justify-between rounded-xl border p-4 text-left text-sm font-medium transition ${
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
        {current.type === 'numeric-input' && (
          <form onSubmit={handleNumericSubmit} className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              inputMode="decimal"
              value={numInput}
              onChange={(e) => setNumInput(e.target.value)}
              disabled={solvedCurrent}
              placeholder="Type your answer..."
              className="min-w-[200px] flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-base text-white outline-none focus:border-amber-400"
            />
            {current.unit && (
              <span className="rounded-lg bg-slate-900 px-3 py-2 font-mono text-sm font-bold text-slate-300">
                {current.unit}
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
        {current.type === 'interactive-target' && (
          <div className="space-y-4">
            <InteractiveTargetPreview challenge={current} value={sliderVal} />
            <label className="block space-y-1.5 text-xs">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>{current.sliderLabel}</span>
                <span className="font-mono text-amber-300">
                  {sliderVal} {current.unit ?? ''}
                </span>
              </div>
              <input
                type="range"
                min={current.min}
                max={current.max}
                step={current.step}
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
        {current.type === 'step-builder' && (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Click steps in logical order ({pickedSteps.length}/{current.steps.length}):</span>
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
            className={`animate-pop-in flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
              feedback.ok
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-100'
                : 'border-rose-400/40 bg-rose-500/15 text-rose-100'
            }`}
          >
            <div className="flex items-start gap-2.5 text-sm">
              {feedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
              )}
              <span>
                <RichMathText text={feedback.msg} />
              </span>
            </div>
            {solvedCurrent && (
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 font-display text-xs font-bold text-slate-950 hover:bg-emerald-300"
              >
                {idx + 1 < challenges.length ? 'Next Challenge' : 'Finish Trial'}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        )}

        {/* 2-Tier Hint Lantern */}
        {!solvedCurrent && (
          <div className="border-t border-slate-800/80 pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setHintLevel((h) => (h < 2 ? ((h + 1) as 1 | 2) : 2));
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                {hintLevel === 0
                  ? 'Need a Hint? (Visual Clue)'
                  : hintLevel === 1
                    ? 'Reveal Step-by-Step Hint'
                    : 'All Hints Shown'}
              </button>
              {mistakesOnCurrent > 0 && (
                <span className="text-[11px] text-slate-400">
                  Take your time—every mistake sharpens intuition!
                </span>
              )}
            </div>
            {hintLevel >= 1 && (
              <div className="mt-2 space-y-1.5 rounded-xl border border-sky-400/25 bg-sky-500/10 p-3 text-xs text-sky-100">
                <div>
                  <strong>Hint 1:</strong> <RichMathText text={current.hints[0]} />
                </div>
                {hintLevel >= 2 && (
                  <div>
                    <strong>Hint 2:</strong> <RichMathText text={current.hints[1]} />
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
