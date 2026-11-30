import React, { useEffect, useState } from 'react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export const RatioScaleLab: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // paint-ratios
  const [cyan, setCyan] = useState(2);
  const [amber, setAmber] = useState(3);

  // proportional
  const [kRate, setKRate] = useState(1.5);
  const [trapTested, setTrapTested] = useState(false);

  const g = gcd(cyan, amber);
  const simpC = cyan / g;
  const simpA = amber / g;

  // Blend RGB between Cyan (#06B6D4) and Amber (#F59E0B)
  const total = cyan + amber;
  const wC = cyan / total;
  const wA = amber / total;
  const r = Math.round(6 * wC + 245 * wA);
  const gr = Math.round(182 * wC + 158 * wA);
  const b = Math.round(212 * wC + 11 * wA);
  const mixedColor = `rgb(${r}, ${gr}, ${b})`;

  useEffect(() => {
    if (variant === 'paint-ratios') {
      if (simpC === 2 && simpA === 3) onCompleteQuest('g6-ratio-q1');
    } else if (variant === 'proportional') {
      if (kRate === 2.5) onCompleteQuest('g7-prop-q1');
      if (trapTested) onCompleteQuest('g7-prop-q2');
    }
  }, [variant, simpC, simpA, kRate, trapTested, onCompleteQuest]);

  if (variant === 'proportional') {
    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-teal-300 uppercase">
              Proportional Ray Graph & Percent Trap Simulator
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              <MathTex tex={`y = ${kRate.toFixed(1)}x \\qquad (x = 4 \\implies y = ${(kRate * 4).toFixed(1)})`} />
            </h3>
          </div>

          <svg viewBox="0 0 360 210" className="w-full rounded-xl border border-slate-800 bg-slate-950/75">
            {Array.from({ length: 7 }, (_, i) => (
              <g key={i}>
                <line x1={40 + i * 48} y1="15" x2={40 + i * 48} y2="180" stroke="rgba(148,163,184,0.12)" />
                <text x={40 + i * 48} y="196" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">{i}</text>
              </g>
            ))}
            <line x1="40" y1="180" x2="340" y2="180" stroke="#64748B" strokeWidth="2" />
            <line x1="40" y1="15" x2="40" y2="180" stroke="#64748B" strokeWidth="2" />
            <line
              x1="40"
              y1="180"
              x2={40 + 6 * 48}
              y2={Math.max(15, 180 - 6 * kRate * 10)}
              stroke="#2DD4BF"
              strokeWidth="3.5"
            />
            {[1, 2, 3, 4].map((x) => {
              const py = 180 - x * kRate * 10;
              if (py < 15) return null;
              return (
                <circle key={x} cx={40 + x * 48} cy={py} r="5" fill="#F5B749" />
              );
            })}
            <circle cx="40" cy="180" r="5" fill="#FFFFFF" />
          </svg>

          <div className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-amber-200">
                Percent Trap Lab: $100 → +20% → −20% = {trapTested ? '$96.00 (Not $100!)' : 'Click to run'}
              </span>
              <button
                onClick={() => { soundEngine.playQuestComplete(); setTrapTested(true); }}
                className="rounded-lg bg-amber-400 px-3 py-1.5 font-bold text-slate-950 hover:bg-amber-300"
              >
                Test +20% then −20% Trap
              </button>
            </div>
            {trapTested && (
              <div className="mt-2 text-slate-200">
                Step 1: $100 × 1.20 = <strong>$120</strong>. Step 2: $120 × 0.80 = <strong>$96</strong> because 20% of $120 is $24!
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Constant of Proportionality (k)</span>
                <span className="font-mono text-teal-300">{kRate.toFixed(1)}</span>
              </div>
              <input type="range" min={0.5} max={4} step={0.5} value={kRate} onChange={(e) => setKRate(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-teal-300 uppercase">
              Harbor Paint Mixing Vat
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              Ratio {cyan} : {amber} <span className="text-slate-400">(Simplified: {simpC} : {simpA})</span>
            </h3>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-teal-200">
            Target: 2 : 3
          </div>
        </div>

        <div className="grid items-center gap-5 sm:grid-cols-2">
          {/* Paint Vat */}
          <div className="flex flex-col items-center rounded-2xl border border-slate-800 bg-slate-950/75 p-5">
            <div
              className="h-36 w-36 rounded-full border-4 border-white/20 shadow-2xl transition-colors duration-300"
              style={{
                background: `radial-gradient(circle at 35% 30%, #ffffff44, ${mixedColor})`,
                boxShadow: `0 0 40px ${mixedColor}55`,
              }}
            />
            <div className="mt-3 text-xs font-semibold text-slate-300">
              {simpC === 2 && simpA === 3 ? 'Exact Harbor Teal Match!' : 'Keep tuning Cyan & Amber scoops!'}
            </div>
          </div>

          {/* Equivalent Ratio Table */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4 text-xs">
            <div className="mb-2 font-bold text-slate-200">Equivalent Batch Table</div>
            <div className="space-y-1.5 font-mono">
              {[1, 2, 3, 4].map((mult) => (
                <div key={mult} className="flex justify-between rounded-lg bg-slate-900 px-3 py-1.5">
                  <span className="text-sky-300">{simpC * mult} Cyan</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-amber-300">{simpA * mult} Amber</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          <div className="flex items-center justify-between rounded-xl border border-sky-400/25 bg-sky-500/10 p-3">
            <span className="font-bold text-sky-200">Cyan Scoops: {cyan}</span>
            <div className="flex gap-2">
              <button onClick={() => { soundEngine.playClick(); setCyan((v) => Math.max(1, v - 1)); }} className="rounded-lg bg-slate-800 px-3 py-1 font-bold text-white">−1</button>
              <button onClick={() => { soundEngine.playClick(); setCyan((v) => Math.min(18, v + 1)); }} className="rounded-lg bg-sky-400 px-3 py-1 font-bold text-slate-950">+1</button>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-amber-400/25 bg-amber-500/10 p-3">
            <span className="font-bold text-amber-200">Amber Scoops: {amber}</span>
            <div className="flex gap-2">
              <button onClick={() => { soundEngine.playClick(); setAmber((v) => Math.max(1, v - 1)); }} className="rounded-lg bg-slate-800 px-3 py-1 font-bold text-white">−1</button>
              <button onClick={() => { soundEngine.playClick(); setAmber((v) => Math.min(18, v + 1)); }} className="rounded-lg bg-amber-400 px-3 py-1 font-bold text-slate-950">+1</button>
            </div>
          </div>
          <button
            onClick={() => {
              soundEngine.playQuestComplete();
              setCyan((c) => Math.min(20, c * 2));
              setAmber((a) => Math.min(30, a * 2));
              onCompleteQuest('g6-ratio-q2');
            }}
            className="w-full rounded-xl bg-teal-400 py-2 font-bold text-slate-950 hover:bg-teal-300"
          >
            Scale Batch ×2 (Same Color!)
          </button>
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
