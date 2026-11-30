import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

interface EquationState {
  lx: number;
  lc: number;
  rx: number;
  rc: number;
}

const PRESET_EQUATIONS: { label: string; init: EquationState; solution: number }[] = [
  { label: '2x + 3 = 11', init: { lx: 2, lc: 3, rx: 0, rc: 11 }, solution: 4 },
  { label: '3x − 2 = 10', init: { lx: 3, lc: -2, rx: 0, rc: 10 }, solution: 4 },
  { label: '2x + 4 = x + 9', init: { lx: 2, lc: 4, rx: 1, rc: 9 }, solution: 5 },
];

export const AlgebraBalanceLab: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // expressions
  const [xVal, setXVal] = useState(4);
  const [exprMode, setExprMode] = useState<'crates' | 'dist'>('dist');
  const [testedX, setTestedX] = useState<Record<number, boolean>>({ 4: true });

  // equations balance scale
  const [eqIdx, setEqIdx] = useState(0);
  const [eq, setEq] = useState<EquationState>(PRESET_EQUATIONS[0].init);
  const [tilt, setTilt] = useState(0);

  const isSolved = eq.lx === 1 && eq.lc === 0 && eq.rx === 0;

  useEffect(() => {
    if (variant === 'expressions') {
      if (exprMode === 'dist' && Object.keys(testedX).length >= 2) onCompleteQuest('g6-expr-q1');
      if (xVal === 6) onCompleteQuest('g6-expr-q2');
    } else if (variant === 'equations') {
      if (isSolved && eqIdx === 0) onCompleteQuest('g7-eq-q1');
      if (isSolved && eqIdx === 2) onCompleteQuest('g7-eq-q2');
    }
  }, [variant, exprMode, testedX, xVal, isSolved, eqIdx, onCompleteQuest]);

  if (variant === 'expressions') {
    const valA = 2 * (xVal + 3);
    const valB = 2 * xVal + 6;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-teal-300 uppercase">
              Mystery Cargo Crate Evaluator
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              {exprMode === 'dist' ? (
                <MathTex tex={`2(x + 3) = ${valA} \\quad|\\quad 2x + 6 = ${valB}`} />
              ) : (
                <MathTex tex={`2x + 3 = 2(${xVal}) + 3 = ${2 * xVal + 3}`} />
              )}
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Expression A */}
            <div className="rounded-2xl border border-sky-400/35 bg-slate-950/75 p-4">
              <div className="mb-2 font-mono text-xs font-bold text-sky-300">
                {exprMode === 'dist' ? 'Packed: 2 boxes of (x + 3)' : '2 Crates + 3 Coins'}
              </div>
              <div className="flex flex-wrap gap-2">
                {[0, 1].map((box) => (
                  <div key={box} className="rounded-xl border border-amber-400/50 bg-amber-400/15 p-2.5">
                    <div className="font-mono text-[11px] font-bold text-amber-200">x = {xVal}</div>
                    {exprMode === 'dist' && (
                      <div className="mt-1 flex gap-1">
                        {[1, 2, 3].map((c) => (
                          <span key={c} className="h-3.5 w-3.5 rounded-full bg-teal-400" />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {exprMode === 'crates' && (
                  <div className="flex items-center gap-1.5 px-2">
                    {[1, 2, 3].map((c) => (
                      <span key={c} className="h-4 w-4 rounded-full bg-teal-400" />
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-3 font-mono text-sm font-bold text-white">
                Total = {exprMode === 'dist' ? valA : 2 * xVal + 3} coins
              </div>
            </div>

            {/* Expression B */}
            <div className="rounded-2xl border border-emerald-400/35 bg-slate-950/75 p-4">
              <div className="mb-2 font-mono text-xs font-bold text-emerald-300">
                {exprMode === 'dist' ? 'Unpacked: 2x + 6' : 'Visual Orbs Inside'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: exprMode === 'dist' ? valB : 2 * xVal + 3 }, (_, i) => (
                  <span
                    key={i}
                    className={`h-4 w-4 rounded-full ${
                      i < 2 * xVal ? 'bg-amber-400' : 'bg-teal-400'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-3 font-mono text-sm font-bold text-emerald-200">
                Total = {exprMode === 'dist' ? valB : 2 * xVal + 3} coins
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { soundEngine.playClick(); setExprMode('dist'); }}
                className={`rounded-xl border py-2 font-bold ${
                  exprMode === 'dist' ? 'border-emerald-400 bg-emerald-500/20 text-white' : 'border-slate-800 bg-slate-900 text-slate-400'
                }`}
              >
                2(x+3) vs 2x+6
              </button>
              <button
                onClick={() => { soundEngine.playClick(); setExprMode('crates'); }}
                className={`rounded-xl border py-2 font-bold ${
                  exprMode === 'crates' ? 'border-amber-400 bg-amber-400/20 text-amber-200' : 'border-slate-800 bg-slate-900 text-slate-400'
                }`}
              >
                2x + 3 Crates
              </button>
            </div>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Coins inside each Mystery Crate (x)</span>
                <span className="font-mono text-amber-300">{xVal}</span>
              </div>
              <input
                type="range"
                min={1}
                max={9}
                step={1}
                value={xVal}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setXVal(v);
                  setTestedX((p) => ({ ...p, [v]: true }));
                }}
                className="w-full"
              />
            </label>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  // Balance scale equations
  const formatSide = (x: number, c: number) => {
    const parts: string[] = [];
    if (x !== 0) parts.push(x === 1 ? 'x' : `${x}x`);
    if (c !== 0) parts.push(c > 0 && parts.length > 0 ? `+ ${c}` : `${c}`);
    return parts.length > 0 ? parts.join(' ') : '0';
  };

  const applyOp = (fn: (s: EquationState) => EquationState) => {
    soundEngine.playClick();
    setTilt(4);
    setTimeout(() => setTilt(0), 220);
    setEq((prev) => fn(prev));
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-amber-300 uppercase">
              Brass Balance Scale Equation Solver
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              <MathTex tex={`${formatSide(eq.lx, eq.lc)} = ${formatSide(eq.rx, eq.rc)}`} />
            </h3>
          </div>
          <button
            onClick={() => {
              soundEngine.playClick();
              setEq(PRESET_EQUATIONS[eqIdx].init);
            }}
            className="flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
          >
            <RotateCcw className="h-3 w-3" /> Reset
          </button>
        </div>

        {/* Visual Tilting Balance Scale */}
        <div className="my-4 flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/75 p-5">
          <div
            className="flex w-full max-w-[440px] items-end justify-between border-b-4 border-amber-400/80 pb-3 transition-transform duration-300"
            style={{ transform: `rotate(${tilt}deg)` }}
          >
            {/* Left Pan */}
            <div className="flex min-h-[110px] w-[44%] flex-col items-center justify-end rounded-xl border border-slate-700 bg-slate-900/90 p-3">
              <div className="flex flex-wrap justify-center gap-1.5">
                {Array.from({ length: Math.max(0, eq.lx) }, (_, i) => (
                  <span key={`lx-${i}`} className="rounded-lg bg-amber-400/25 px-2.5 py-1 font-mono text-xs font-bold text-amber-200 ring-1 ring-amber-400">
                    x
                  </span>
                ))}
                {eq.lc !== 0 && (
                  <span className="rounded-lg bg-sky-500/20 px-2.5 py-1 font-mono text-xs font-bold text-sky-200 ring-1 ring-sky-400/50">
                    {eq.lc > 0 ? `+${eq.lc}` : eq.lc}
                  </span>
                )}
              </div>
              <div className="mt-2 text-[11px] font-semibold text-slate-400">Left Pan</div>
            </div>

            <div className="font-display text-xl font-bold text-amber-300">=</div>

            {/* Right Pan */}
            <div className="flex min-h-[110px] w-[44%] flex-col items-center justify-end rounded-xl border border-slate-700 bg-slate-900/90 p-3">
              <div className="flex flex-wrap justify-center gap-1.5">
                {Array.from({ length: Math.max(0, eq.rx) }, (_, i) => (
                  <span key={`rx-${i}`} className="rounded-lg bg-amber-400/25 px-2.5 py-1 font-mono text-xs font-bold text-amber-200 ring-1 ring-amber-400">
                    x
                  </span>
                ))}
                {eq.rc !== 0 && (
                  <span className="rounded-lg bg-teal-500/20 px-2.5 py-1 font-mono text-xs font-bold text-teal-200 ring-1 ring-teal-400/50">
                    {eq.rc > 0 ? `+${eq.rc}` : eq.rc}
                  </span>
                )}
              </div>
              <div className="mt-2 text-[11px] font-semibold text-slate-400">Right Pan</div>
            </div>
          </div>

          {/* Fulcrum Triangle */}
          <div className="h-0 w-0 border-r-[18px] border-b-[26px] border-l-[18px] border-r-transparent border-b-amber-400/80 border-l-transparent" />

          {isSolved && (
            <div className="mt-3 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-4 py-2 font-mono text-sm font-bold text-emerald-200">
              Balanced & Solved! x = {eq.rc}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          <div className="font-bold text-slate-200">Choose Equation</div>
          <div className="grid gap-1.5">
            {PRESET_EQUATIONS.map((p, idx) => (
              <button
                key={p.label}
                onClick={() => {
                  soundEngine.playClick();
                  setEqIdx(idx);
                  setEq(p.init);
                }}
                className={`rounded-xl border px-3 py-2 text-left font-mono font-bold ${
                  eqIdx === idx
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                    : 'border-slate-800 bg-slate-900 text-slate-300'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="pt-1 font-bold text-slate-200">Apply Equal Move to BOTH Pans</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => applyOp((s) => ({ ...s, lc: s.lc - 3, rc: s.rc - 3 }))}
              className="rounded-xl border border-sky-400/40 bg-sky-500/15 py-2 font-mono font-bold text-sky-200 hover:bg-sky-500/25"
            >
              −3 Both Sides
            </button>
            <button
              onClick={() => applyOp((s) => ({ ...s, lc: s.lc + 2, rc: s.rc + 2 }))}
              className="rounded-xl border border-sky-400/40 bg-sky-500/15 py-2 font-mono font-bold text-sky-200 hover:bg-sky-500/25"
            >
              +2 Both Sides
            </button>
            <button
              onClick={() => applyOp((s) => ({ ...s, lc: s.lc - 4, rc: s.rc - 4 }))}
              className="rounded-xl border border-sky-400/40 bg-sky-500/15 py-2 font-mono font-bold text-sky-200 hover:bg-sky-500/25"
            >
              −4 Both Sides
            </button>
            <button
              onClick={() =>
                applyOp((s) => ({ ...s, lx: s.lx - 1, rx: s.rx - 1 }))
              }
              disabled={eq.rx <= 0}
              className="rounded-xl border border-amber-400/40 bg-amber-500/15 py-2 font-mono font-bold text-amber-200 hover:bg-amber-500/25 disabled:opacity-35"
            >
              −x Both Sides
            </button>
            <button
              onClick={() =>
                applyOp((s) => ({
                  lx: s.lx / 2,
                  lc: s.lc / 2,
                  rx: s.rx / 2,
                  rc: s.rc / 2,
                }))
              }
              disabled={eq.lx !== 2 || eq.lc % 2 !== 0 || eq.rc % 2 !== 0}
              className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 py-2 font-mono font-bold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-35"
            >
              ÷2 Both Sides
            </button>
            <button
              onClick={() =>
                applyOp((s) => ({
                  lx: s.lx / 3,
                  lc: s.lc / 3,
                  rx: s.rx / 3,
                  rc: s.rc / 3,
                }))
              }
              disabled={eq.lx !== 3 || eq.lc % 3 !== 0 || eq.rc % 3 !== 0}
              className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 py-2 font-mono font-bold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-35"
            >
              ÷3 Both Sides
            </button>
          </div>
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
