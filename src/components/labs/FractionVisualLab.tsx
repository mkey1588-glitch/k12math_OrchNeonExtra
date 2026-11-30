import React, { useEffect, useState } from 'react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

export const FractionVisualLab: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // intro & equivalent
  const [num, setNum] = useState(variant === 'equivalent' ? 2 : 3);
  const [den, setDen] = useState(variant === 'equivalent' ? 3 : 4);
  const [multK, setMultK] = useState(1);
  const [testedEquivK, setTestedEquivK] = useState<Record<number, boolean>>({});

  // multiply-add
  const [opMode, setOpMode] = useState<'mul' | 'add'>('mul');
  const [aN, setAN] = useState(2);
  const [aD, setAD] = useState(3);
  const [bN, setBN] = useState(3);
  const [bD, setBD] = useState(4);

  const clampedNum = Math.min(num, den);

  useEffect(() => {
    if (variant === 'intro') {
      if (clampedNum === 3 && den === 4) onCompleteQuest('g3-frac-q1');
      if (den >= 2 && clampedNum === den) onCompleteQuest('g3-frac-q2');
    } else if (variant === 'equivalent') {
      if (clampedNum === 2 && den === 3 && multK === 4) onCompleteQuest('g4-equiv-q1');
      if (clampedNum === 3 && den === 4 && testedEquivK[2] && testedEquivK[3]) {
        onCompleteQuest('g4-equiv-q2');
      }
    } else if (variant === 'multiply-add') {
      if (opMode === 'mul' && aN === 2 && aD === 3 && bN === 3 && bD === 4) {
        onCompleteQuest('g5-fracops-q1');
      }
      if (opMode === 'add' && aN === 1 && aD === 2 && bN === 1 && bD === 3) {
        onCompleteQuest('g5-fracops-q2');
      }
    }
  }, [variant, clampedNum, den, multK, testedEquivK, opMode, aN, aD, bN, bD, onCompleteQuest]);

  if (variant === 'multiply-add') {
    const prodN = aN * bN;
    const prodD = aD * bD;
    const commonD = aD * bD;
    const sumN = aN * bD + bN * aD;

    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-sky-300 uppercase">
              {opMode === 'mul' ? 'Overlapping Fraction Area Grid' : 'Common-Denominator Grid Builder'}
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-white">
              {opMode === 'mul' ? (
                <MathTex tex={`\\frac{${aN}}{${aD}} \\times \\frac{${bN}}{${bD}} = \\frac{${prodN}}{${prodD}}`} />
              ) : (
                <MathTex
                  tex={`\\frac{${aN}}{${aD}} + \\frac{${bN}}{${bD}} = \\frac{${aN * bD}}{${commonD}} + \\frac{${bN * aD}}{${commonD}} = \\frac{${sumN}}{${commonD}}`}
                />
              )}
            </h3>
          </div>

          {opMode === 'mul' ? (
            <div className="my-4 flex flex-col items-center">
              <div
                className="grid w-full max-w-[340px] gap-1 rounded-2xl border border-slate-700 bg-slate-950 p-3"
                style={{
                  gridTemplateColumns: `repeat(${aD}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: bD }, (_, r) =>
                  Array.from({ length: aD }, (_, c) => {
                    const hitA = c < aN;
                    const hitB = r < bN;
                    const both = hitA && hitB;
                    return (
                      <div
                        key={`${r}-${c}`}
                        className={`h-11 rounded-md border transition ${
                          both
                            ? 'border-emerald-300 bg-emerald-400/75 shadow-inner'
                            : hitA
                              ? 'border-sky-400/50 bg-sky-500/25'
                              : hitB
                                ? 'border-amber-400/50 bg-amber-500/25'
                                : 'border-slate-800 bg-slate-900'
                        }`}
                      />
                    );
                  })
                )}
              </div>
              <p className="mt-3 text-xs text-slate-300">
                Emerald overlap = <strong className="text-emerald-300">{prodN}</strong> out of{' '}
                <strong className="text-white">{prodD}</strong> equal tiles!
              </p>
            </div>
          ) : (
            <div className="my-5 space-y-3">
              {[
                { label: `${aN}/${aD} = ${aN * bD}/${commonD}`, count: aN * bD, color: 'bg-sky-400/75' },
                { label: `${bN}/${bD} = ${bN * aD}/${commonD}`, count: bN * aD, color: 'bg-amber-400/75' },
              ].map((bar, bi) => (
                <div key={bi} className="space-y-1">
                  <div className="font-mono text-xs font-semibold text-slate-300">{bar.label}</div>
                  <div
                    className="grid gap-1 rounded-xl border border-slate-800 bg-slate-950 p-2"
                    style={{ gridTemplateColumns: `repeat(${commonD}, minmax(0, 1fr))` }}
                  >
                    {Array.from({ length: commonD }, (_, i) => (
                      <div
                        key={i}
                        className={`h-8 rounded ${i < bar.count ? bar.color : 'bg-slate-900'}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
              <div className="rounded-xl bg-slate-950/75 p-2.5 text-center font-mono text-sm font-bold text-emerald-300">
                Combined Total = {sumN} / {commonD}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { soundEngine.playClick(); setOpMode('mul'); }}
                className={`rounded-xl border py-2 font-bold ${
                  opMode === 'mul' ? 'border-emerald-400 bg-emerald-500/20 text-white' : 'border-slate-800 bg-slate-900 text-slate-400'
                }`}
              >
                Multiply Mode (×)
              </button>
              <button
                onClick={() => { soundEngine.playClick(); setOpMode('add'); }}
                className={`rounded-xl border py-2 font-bold ${
                  opMode === 'add' ? 'border-amber-400 bg-amber-400/20 text-amber-200' : 'border-slate-800 bg-slate-900 text-slate-400'
                }`}
              >
                Add Mode (+)
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="font-semibold text-sky-300">Frac A Top: {aN}</span>
                <input type="range" min={1} max={aD} value={aN} onChange={(e) => setAN(Number(e.target.value))} className="w-full" />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-sky-300">Frac A Bottom: {aD}</span>
                <input type="range" min={2} max={6} value={aD} onChange={(e) => { const v = Number(e.target.value); setAD(v); setAN((n) => Math.min(n, v)); }} className="w-full" />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-amber-300">Frac B Top: {bN}</span>
                <input type="range" min={1} max={bD} value={bN} onChange={(e) => setBN(Number(e.target.value))} className="w-full" />
              </label>
              <label className="space-y-1">
                <span className="font-semibold text-amber-300">Frac B Bottom: {bD}</span>
                <input type="range" min={2} max={6} value={bD} onChange={(e) => { const v = Number(e.target.value); setBD(v); setBN((n) => Math.min(n, v)); }} className="w-full" />
              </label>
            </div>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  // intro or equivalent
  const eqNum = clampedNum * multK;
  const eqDen = den * multK;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-amber-300 uppercase">
              {variant === 'equivalent' ? 'Laser Subdivider Equivalence Lab' : 'Synchronized Pie · Bar · Number Line'}
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              {variant === 'equivalent' ? (
                <MathTex tex={`\\frac{${clampedNum}}{${den}} \\times \\frac{${multK}}{${multK}} = \\frac{${eqNum}}{${eqDen}}`} />
              ) : (
                <MathTex tex={`\\frac{${clampedNum}}{${den}} = ${((clampedNum / den) * 100).toFixed(0)}\\%`} />
              )}
            </h3>
          </div>
        </div>

        <div className="grid items-center gap-5 sm:grid-cols-[190px_1fr]">
          {/* Pie SVG */}
          <svg viewBox="-110 -110 220 220" className="mx-auto h-44 w-44">
            {Array.from({ length: eqDen }, (_, i) => {
              const a0 = (i / eqDen) * Math.PI * 2 - Math.PI / 2;
              const a1 = ((i + 1) / eqDen) * Math.PI * 2 - Math.PI / 2;
              const x0 = Math.cos(a0) * 95;
              const y0 = Math.sin(a0) * 95;
              const x1 = Math.cos(a1) * 95;
              const y1 = Math.sin(a1) * 95;
              const shaded = i < eqNum;
              const largeArc = a1 - a0 > Math.PI ? 1 : 0;
              return (
                <path
                  key={i}
                  d={`M 0 0 L ${x0} ${y0} A 95 95 0 ${largeArc} 1 ${x1} ${y1} Z`}
                  fill={shaded ? '#F5B749' : '#0F172A'}
                  fillOpacity={shaded ? 0.8 : 1}
                  stroke="#1E293B"
                  strokeWidth="2"
                />
              );
            })}
          </svg>

          {/* Bar + Number Line */}
          <div className="space-y-4">
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-300">
                Fraction Bar ({eqNum} of {eqDen} shaded)
              </div>
              <div
                className="grid gap-1 rounded-xl border border-slate-800 bg-slate-950 p-2"
                style={{ gridTemplateColumns: `repeat(${eqDen}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: eqDen }, (_, i) => (
                  <div
                    key={i}
                    className={`h-9 rounded ${
                      i < eqNum ? 'bg-amber-400/80' : 'bg-slate-900'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 0 to 1 Number Line */}
            <div>
              <div className="mb-1 text-xs font-semibold text-slate-300">Number Line Address (0 to 1)</div>
              <svg viewBox="0 0 320 55" className="w-full">
                <line x1="16" y1="24" x2="304" y2="24" stroke="#475569" strokeWidth="3" />
                {Array.from({ length: eqDen + 1 }, (_, i) => {
                  const x = 16 + (i / eqDen) * 288;
                  return (
                    <line
                      key={i}
                      x1={x}
                      y1="17"
                      x2={x}
                      y2="31"
                      stroke={i === 0 || i === eqDen ? '#38BDF8' : '#64748B'}
                      strokeWidth="2"
                    />
                  );
                })}
                <circle
                  cx={16 + (eqNum / eqDen) * 288}
                  cy="24"
                  r="7"
                  fill="#F5B749"
                />
                <text x="16" y="47" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">0</text>
                <text x="304" y="47" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">1</text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Numerator (Shaded Parts)</span>
              <span className="font-mono text-amber-300">{clampedNum}</span>
            </div>
            <input type="range" min={1} max={den} step={1} value={clampedNum} onChange={(e) => setNum(Number(e.target.value))} className="w-full" />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Denominator (Equal Parts in 1 Whole)</span>
              <span className="font-mono text-sky-300">{den}</span>
            </div>
            <input
              type="range"
              min={2}
              max={8}
              step={1}
              value={den}
              onChange={(e) => {
                const v = Number(e.target.value);
                setDen(v);
                setNum((n) => Math.min(n, v));
              }}
              className="w-full"
            />
          </label>

          {variant === 'equivalent' && (
            <label className="block space-y-1 pt-1">
              <div className="flex justify-between font-semibold text-emerald-200">
                <span>Equivalence Multiplier (×k / k)</span>
                <span className="font-mono">×{multK}</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={1}
                value={multK}
                onChange={(e) => {
                  const k = Number(e.target.value);
                  setMultK(k);
                  setTestedEquivK((prev) => ({ ...prev, [k]: true }));
                }}
                className="w-full"
              />
            </label>
          )}
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
