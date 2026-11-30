import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, Eye, Lightbulb, ShieldAlert, Sparkles } from 'lucide-react';
import { CognitiveDepth, ConceptNode } from '../../types/curriculum';
import { COGNITIVE_STAGES } from '../../data/realms';
import { useGameStore } from '../../state/gameStore';
import { MathTex, RichMathText } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

interface ApproachesPanelProps {
  concept: ConceptNode;
  onGoToLab: () => void;
}

const DEPTH_OPTIONS: { id: CognitiveDepth; label: string; desc: string }[] = [
  { id: 'story', label: 'Guided Story', desc: 'Playful everyday intuition' },
  { id: 'visual', label: 'Visual Explorer', desc: 'Patterns & concrete models' },
  { id: 'formal', label: 'Deep Insight', desc: 'Precise mathematical structure' },
];

export const ApproachesPanel: React.FC<ApproachesPanelProps> = ({ concept, onGoToLab }) => {
  const { cognitiveDepth, setCognitiveDepth } = useGameStore();
  const [lensIdx, setLensIdx] = useState(0);

  const stage = COGNITIVE_STAGES[concept.stageId];
  const approach = concept.approaches[lensIdx] ?? concept.approaches[0];

  const lensIcons = [BookOpen, Eye, Compass];

  return (
    <div className="space-y-5">
      {/* Cognitive Stage & Depth Selector Bar */}
      <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="rounded-lg px-2.5 py-0.5 font-mono text-[11px] font-bold"
              style={{
                backgroundColor: `${stage.accentColor}22`,
                color: stage.accentColor,
              }}
            >
              {stage.name} · {stage.grades}
            </span>
            <span className="text-xs font-medium text-slate-400">{stage.piagetBruner}</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">{stage.pedagogyNote}</p>
        </div>

        {/* Explanation Depth Switcher */}
        <div className="flex items-center gap-1 rounded-xl border border-slate-700/80 bg-slate-900/90 p-1">
          {DEPTH_OPTIONS.map((d) => (
            <button
              key={d.id}
              onClick={() => {
                soundEngine.playClick();
                setCognitiveDepth(d.id);
              }}
              title={d.desc}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                cognitiveDepth === d.id
                  ? 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Explanatory Lens Tabs */}
      <div className="grid gap-3 sm:grid-cols-3">
        {concept.approaches.map((app, idx) => {
          const Icon = lensIcons[idx] ?? Sparkles;
          const active = idx === lensIdx;
          const lensBadge =
            idx === 0 ? 'Lens 1 · In Your World' : idx === 1 ? 'Lens 2 · See the Pattern' : 'Lens 3 · Math Blueprint';
          return (
            <button
              key={app.lens}
              onClick={() => {
                soundEngine.playClick();
                setLensIdx(idx);
              }}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-amber-400/60 bg-amber-400/10 shadow-lg shadow-amber-500/10'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                <Icon className="h-3.5 w-3.5" />
                {lensBadge}
              </div>
              <div className="mt-1.5 font-display text-base font-bold text-white">{app.title}</div>
              <div className="mt-0.5 text-xs text-slate-400">{app.realLifeSetting}</div>
            </button>
          );
        })}
      </div>

      {/* Active Lens Content */}
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="glass-panel space-y-5 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div>
              <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-300">
                Real-Life Scenario · {approach.realLifeSetting}
              </span>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                {approach.title}
              </h3>
            </div>
          </div>

          {/* Summary tailored to Cognitive Depth */}
          <div className="rounded-2xl border border-amber-400/25 bg-gradient-to-br from-amber-500/10 via-slate-900/60 to-sky-500/10 p-4 text-sm leading-relaxed text-slate-100">
            <RichMathText text={approach.summaryByDepth[cognitiveDepth]} />
          </div>

          {/* Concrete Steps */}
          <div className="space-y-3">
            {approach.steps.map((step, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-800 bg-slate-950/65 p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/20 font-mono text-xs font-bold text-sky-300">
                    {i + 1}
                  </span>
                  <h4 className="font-display text-sm font-bold text-white">{step.heading}</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  <RichMathText text={step.body} />
                </p>
                {step.mathTex && (
                  <div className="mt-2.5 overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2 text-center text-amber-200">
                    <MathTex tex={step.mathTex} display />
                  </div>
                )}
                <div className="mt-2 flex items-start gap-1.5 text-xs text-teal-300/90">
                  <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <RichMathText text={step.visualHint} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Key Formula, Symbol Decoder, Misconception Buster, CTA */}
        <div className="space-y-4">
          {approach.keyFormulaTex && (
            <div className="glass-panel rounded-2xl p-4">
              <div className="text-[11px] font-bold tracking-wider text-sky-300 uppercase">
                Key Blueprint Formula
              </div>
              <div className="mt-2 overflow-x-auto rounded-xl border border-sky-400/30 bg-slate-950/80 p-3 text-center text-white">
                <MathTex tex={approach.keyFormulaTex} display />
              </div>
            </div>
          )}

          {approach.symbolGuide && approach.symbolGuide.length > 0 && (
            <div className="glass-panel rounded-2xl p-4">
              <div className="mb-2.5 text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                Symbol-by-Symbol Plain English
              </div>
              <div className="space-y-2">
                {approach.symbolGuide.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-2.5 text-xs"
                  >
                    <span className="shrink-0 rounded-lg bg-amber-400/15 px-2.5 py-1 font-mono font-bold text-amber-200">
                      <MathTex tex={item.symbol} />
                    </span>
                    <span className="text-slate-300">{item.meaning}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {approach.misconception && (
            <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-rose-300 uppercase">
                <ShieldAlert className="h-3.5 w-3.5" />
                Common Myth vs. Truth
              </div>
              <p className="mt-2 text-xs text-rose-100/90">
                <strong>Myth:</strong> <RichMathText text={approach.misconception.myth} />
              </p>
              <p className="mt-1.5 text-xs text-emerald-200">
                <strong>Truth:</strong> <RichMathText text={approach.misconception.truth} />
              </p>
            </div>
          )}

          <div className="glass-panel rounded-2xl p-4">
            <div className="text-xs font-semibold text-slate-300">
              Ready to experiment with this idea hands-on?
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              <RichMathText text={concept.labIntro} />
            </p>
            <button
              onClick={() => {
                soundEngine.playClick();
                onGoToLab();
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-teal-400 px-4 py-2.5 font-display text-sm font-bold text-slate-950 transition hover:from-sky-300 hover:to-teal-300"
            >
              Open Interactive Lab
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
