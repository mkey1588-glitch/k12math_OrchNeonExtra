import React, { useEffect, useMemo, useState } from 'react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}
const normalCdf = (z: number) => 0.5 * (1 + erf(z / Math.SQRT2));

export const DataProbabilityLab: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // pictograph
  const [votes, setVotes] = useState({ Fox: 4, Owl: 2, Turtle: 3, Deer: 1 });
  const [iconScale, setIconScale] = useState<1 | 2>(1);

  // mean-median pebbles
  const [pebbles, setPebbles] = useState([2, 4, 6, 8, 10]);

  // probability spinner
  const [goldSlices, setGoldSlices] = useState(2);
  const totalSlices = 8;
  const [spinResults, setSpinResults] = useState({ gold: 0, blue: 0 });
  const [wheelAngle, setWheelAngle] = useState(0);

  // normal distribution
  const [z1, setZ1] = useState(-1);
  const [z2, setZ2] = useState(1);
  const [galtonBins, setGaltonBins] = useState<number[]>(Array(9).fill(0));

  const totalVotes = votes.Fox + votes.Owl + votes.Turtle + votes.Deer;
  const mean = pebbles.reduce((a, b) => a + b, 0) / pebbles.length;
  const sortedPebbles = useMemo(() => [...pebbles].sort((a, b) => a - b), [pebbles]);
  const median = sortedPebbles[Math.floor(sortedPebbles.length / 2)];
  const totalSpins = spinResults.gold + spinResults.blue;
  const galtonTotal = galtonBins.reduce((a, b) => a + b, 0);

  useEffect(() => {
    if (variant === 'pictograph') {
      if (totalVotes >= 12) onCompleteQuest('g2-data-q1');
      if (iconScale === 2) onCompleteQuest('g2-data-q2');
    } else if (variant === 'mean-median') {
      if (Math.abs(mean - median) < 0.15) onCompleteQuest('g6-stat-q1');
      if (mean - median >= 1.5) onCompleteQuest('g6-stat-q2');
    } else if (variant === 'probability') {
      if (totalSpins >= 200) onCompleteQuest('g7-prob-q1');
      if (goldSlices * 2 === totalSlices && totalSpins > 0) onCompleteQuest('g7-prob-q2');
    } else if (variant === 'normal') {
      if (Math.abs(z1 + 1) < 0.05 && Math.abs(z2 - 1) < 0.05) onCompleteQuest('g12-norm-q1');
      if (galtonTotal >= 100) onCompleteQuest('g12-norm-q2');
    }
  }, [
    variant,
    totalVotes,
    iconScale,
    mean,
    median,
    totalSpins,
    goldSlices,
    totalSlices,
    z1,
    z2,
    galtonTotal,
    onCompleteQuest,
  ]);

  if (variant === 'pictograph') {
    const entries = Object.entries(votes) as [keyof typeof votes, number][];
    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                Meadow Wildlife Survey Chart
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                Total Votes: {totalVotes} (Key: 1 ⭐ = {iconScale} {iconScale === 1 ? 'vote' : 'votes'})
              </h3>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/75 p-4">
            {entries.map(([animal, count]) => (
              <div key={animal} className="grid grid-cols-[90px_1fr_50px] items-center gap-3">
                <span className="text-xs font-bold text-slate-200">{animal}</span>
                <div className="flex min-h-[28px] flex-wrap items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1">
                  {Array.from({ length: Math.floor(count / iconScale) }, (_, i) => (
                    <span key={i} className="text-sm">⭐</span>
                  ))}
                  {iconScale === 2 && count % 2 === 1 && (
                    <span className="text-xs opacity-60">✨½</span>
                  )}
                </div>
                <span className="text-right font-mono text-xs font-bold text-amber-300">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <button
              onClick={() => { soundEngine.playClick(); setIconScale((s) => (s === 1 ? 2 : 1)); }}
              className="w-full rounded-xl border border-amber-400/40 bg-amber-400/15 py-2 font-bold text-amber-200 hover:bg-amber-400/25"
            >
              Scale: {iconScale} {iconScale === 1 ? 'vote' : 'votes'}/icon (Toggle ×1 / ×2)
            </button>
            <div className="grid grid-cols-2 gap-2">
              {entries.map(([animal]) => (
                <button
                  key={animal}
                  onClick={() => {
                    soundEngine.playClick();
                    setVotes((v) => ({ ...v, [animal]: v[animal] + 1 }));
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-900 py-2 font-semibold text-white hover:border-sky-400"
                >
                  +1 {animal}
                </button>
              ))}
            </div>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  if (variant === 'mean-median') {
    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-teal-300 uppercase">
                Seesaw Mean Fulcrum vs. Median
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                Mean = <span className="text-amber-300">{mean.toFixed(2)}</span> · Median ={' '}
                <span className="text-sky-300">{median}</span>
              </h3>
            </div>
            <button
              onClick={() => { soundEngine.playClick(); setPebbles([2, 4, 6, 8, 10]); }}
              className="rounded-lg border border-slate-700 px-3 py-1 text-xs text-slate-300 hover:bg-slate-800"
            >
              Reset Symmetric
            </button>
          </div>

          <svg viewBox="0 0 420 150" className="my-2 w-full rounded-xl border border-slate-800 bg-slate-950/75">
            <line x1="30" y1="95" x2="390" y2="95" stroke="#94A3B8" strokeWidth="4" />
            {Array.from({ length: 17 }, (_, n) => {
              const x = 35 + (n / 16) * 350;
              return (
                <g key={n}>
                  <line x1={x} y1="90" x2={x} y2="100" stroke="#64748B" />
                  <text x={x} y="142" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono">{n}</text>
                </g>
              );
            })}
            {/* Pebbles */}
            {pebbles.map((val, idx) => {
              const x = 35 + (val / 16) * 350;
              return (
                <circle
                  key={idx}
                  cx={x}
                  cy={82}
                  r="8"
                  fill={idx === pebbles.length - 1 ? '#F472B6' : '#38BDF8'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              );
            })}
            {/* Mean Fulcrum Triangle */}
            {(() => {
              const mx = 35 + (mean / 16) * 350;
              return (
                <g>
                  <polygon points={`${mx},97 ${mx - 10},120 ${mx + 10},120`} fill="#F5B749" />
                  <text x={mx} y="131" textAnchor="middle" fill="#F5B749" fontSize="9" fontWeight="700">MEAN</text>
                </g>
              );
            })()}
            {/* Median Marker */}
            {(() => {
              const medX = 35 + (median / 16) * 350;
              return (
                <g>
                  <line x1={medX} y1="36" x2={medX} y2="70" stroke="#2DD4BF" strokeWidth="2.5" />
                  <text x={medX} y="28" textAnchor="middle" fill="#2DD4BF" fontSize="9" fontWeight="700">MEDIAN</text>
                </g>
              );
            })()}
          </svg>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-2.5 rounded-2xl p-4 text-xs">
            <div className="font-bold text-slate-200">Slide Any Pebble (Watch the Outlier!)</div>
            {pebbles.map((val, idx) => (
              <label key={idx} className="block space-y-0.5">
                <div className="flex justify-between font-semibold text-slate-300">
                  <span>{idx === pebbles.length - 1 ? 'Pebble 5 (Outlier Tester)' : `Pebble ${idx + 1}`}</span>
                  <span className="font-mono text-sky-300">{val}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={16}
                  step={1}
                  value={val}
                  onChange={(e) => {
                    const nv = Number(e.target.value);
                    setPebbles((prev) => prev.map((v, i) => (i === idx ? nv : v)));
                  }}
                  className="w-full"
                />
              </label>
            ))}
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  if (variant === 'probability') {
    const theoGold = (goldSlices / totalSlices) * 100;
    const empGold = totalSpins > 0 ? (spinResults.gold / totalSpins) * 100 : 0;

    const runSpins = (count: number) => {
      soundEngine.playClick();
      const p = goldSlices / totalSlices;
      let gAdd = 0;
      for (let i = 0; i < count; i++) {
        if (Math.random() < p) gAdd++;
      }
      setWheelAngle((a) => a + 360 + Math.random() * 360);
      setSpinResults((prev) => ({
        gold: prev.gold + gAdd,
        blue: prev.blue + (count - gAdd),
      }));
    };

    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-teal-300 uppercase">
              Law of Large Numbers Spinner
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              Total Spins: {totalSpins} — Empirical Gold: {empGold.toFixed(1)}% vs. Theoretical: {theoGold.toFixed(1)}%
            </h3>
          </div>

          <div className="grid items-center gap-5 sm:grid-cols-2">
            {/* Spinner SVG */}
            <div className="flex flex-col items-center">
              <div className="mb-1 text-amber-300">▼</div>
              <svg
                viewBox="-100 -100 200 200"
                className="h-44 w-44 transition-transform duration-500"
                style={{ transform: `rotate(${wheelAngle}deg)` }}
              >
                {Array.from({ length: totalSlices }, (_, i) => {
                  const a0 = (i / totalSlices) * Math.PI * 2;
                  const a1 = ((i + 1) / totalSlices) * Math.PI * 2;
                  const isGold = i < goldSlices;
                  return (
                    <path
                      key={i}
                      d={`M 0 0 L ${Math.cos(a0) * 90} ${Math.sin(a0) * 90} A 90 90 0 0 1 ${Math.cos(a1) * 90} ${Math.sin(a1) * 90} Z`}
                      fill={isGold ? '#F5B749' : '#0284C7'}
                      stroke="#0F172A"
                      strokeWidth="2"
                    />
                  );
                })}
                <circle cx="0" cy="0" r="10" fill="#FFFFFF" />
              </svg>
            </div>

            {/* Empirical vs Theoretical Bars */}
            <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/75 p-4 text-xs">
              <div>
                <div className="mb-1 flex justify-between font-semibold text-amber-200">
                  <span>Theoretical Gold ({goldSlices}/{totalSlices})</span>
                  <span className="font-mono">{theoGold.toFixed(1)}%</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-slate-900">
                  <div className="h-full bg-amber-400" style={{ width: `${theoGold}%` }} />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between font-semibold text-teal-200">
                  <span>Empirical Gold ({spinResults.gold}/{totalSpins})</span>
                  <span className="font-mono">{empGold.toFixed(1)}%</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-slate-900">
                  <div className="h-full bg-teal-400 transition-all duration-300" style={{ width: `${empGold}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-amber-200">
                <span>Gold Slices</span>
                <span className="font-mono">{goldSlices} / {totalSlices}</span>
              </div>
              <input
                type="range"
                min={1}
                max={totalSlices - 1}
                step={1}
                value={goldSlices}
                onChange={(e) => {
                  setGoldSlices(Number(e.target.value));
                  setSpinResults({ gold: 0, blue: 0 });
                }}
                className="w-full"
              />
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => runSpins(1)} className="rounded-xl bg-slate-800 py-2 font-bold text-white hover:bg-slate-700">Spin 1×</button>
              <button onClick={() => runSpins(20)} className="rounded-xl bg-sky-500/25 py-2 font-bold text-sky-200 ring-1 ring-sky-400/40">Spin 20×</button>
              <button onClick={() => runSpins(200)} className="rounded-xl bg-amber-400 py-2 font-bold text-slate-950 hover:bg-amber-300">Spin 200×</button>
            </div>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  // Normal Distribution & Galton Board
  const lo = Math.min(z1, z2);
  const hi = Math.max(z1, z2);
  const probPct = (normalCdf(hi) - normalCdf(lo)) * 100;
  const dropGalton = (n: number) => {
    soundEngine.playQuestComplete();
    setGaltonBins((prev) => {
      const next = [...prev];
      for (let i = 0; i < n; i++) {
        let right = 0;
        for (let row = 0; row < 8; row++) {
          if (Math.random() < 0.5) right++;
        }
        next[right]++;
      }
      return next;
    });
  };
  const maxBin = Math.max(1, ...galtonBins);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
        <div>
          <span className="font-mono text-[11px] font-bold tracking-wider text-pink-300 uppercase">
            Bell Curve Area & Galton Bead Tower
          </span>
          <h3 className="font-display text-lg font-bold text-white">
            <MathTex tex={`P(${lo.toFixed(1)} \\le Z \\le ${hi.toFixed(1)}) = ${probPct.toFixed(1)}\\%`} />
          </h3>
        </div>

        <svg viewBox="0 0 420 185" className="w-full rounded-xl border border-slate-800 bg-slate-950/75">
          {/* Galton Histogram Bars behind curve */}
          {galtonTotal > 0 &&
            galtonBins.map((count, idx) => {
              const bx = 42 + idx * 38;
              const bh = (count / maxBin) * 115;
              return (
                <rect
                  key={idx}
                  x={bx}
                  y={155 - bh}
                  width={26}
                  height={bh}
                  rx={4}
                  fill="rgba(56,189,248,0.28)"
                  stroke="rgba(56,189,248,0.5)"
                />
              );
            })}

          {/* Shaded Normal Area */}
          {(() => {
            const pts: string[] = [];
            const steps = 60;
            const xStart = 210 + lo * 55;
            const xEnd = 210 + hi * 55;
            pts.push(`${xStart},155`);
            for (let i = 0; i <= steps; i++) {
              const z = lo + (i / steps) * (hi - lo);
              const px = 210 + z * 55;
              const py = 155 - Math.exp(-0.5 * z * z) * 125;
              pts.push(`${px},${py}`);
            }
            pts.push(`${xEnd},155`);
            return <polygon points={pts.join(' ')} fill="rgba(244,114,182,0.35)" />;
          })()}

          {/* Bell Curve Path */}
          <path
            d={Array.from({ length: 101 }, (_, i) => {
              const z = -3.4 + (i / 100) * 6.8;
              const px = 210 + z * 55;
              const py = 155 - Math.exp(-0.5 * z * z) * 125;
              return `${i === 0 ? 'M' : 'L'} ${px} ${py}`;
            }).join(' ')}
            fill="none"
            stroke="#F472B6"
            strokeWidth="3"
          />
          <line x1="15" y1="155" x2="405" y2="155" stroke="#64748B" strokeWidth="2" />
          {[-3, -2, -1, 0, 1, 2, 3].map((z) => (
            <text key={z} x={210 + z * 55} y="172" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
              {z}σ
            </text>
          ))}
        </svg>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: '±1σ (68%)', a: -1, b: 1 },
              { label: '±2σ (95%)', a: -2, b: 2 },
              { label: '±3σ (99.7%)', a: -3, b: 3 },
            ].map((p) => (
              <button
                key={p.label}
                onClick={() => { soundEngine.playClick(); setZ1(p.a); setZ2(p.b); }}
                className="rounded-lg border border-slate-700 bg-slate-900 py-1.5 font-semibold text-slate-200 hover:border-pink-400"
              >
                {p.label}
              </button>
            ))}
          </div>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Left Z-Bound (z₁)</span>
              <span className="font-mono text-pink-300">{z1.toFixed(1)}</span>
            </div>
            <input type="range" min={-3} max={2.5} step={0.5} value={z1} onChange={(e) => setZ1(Number(e.target.value))} className="w-full" />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Right Z-Bound (z₂)</span>
              <span className="font-mono text-pink-300">{z2.toFixed(1)}</span>
            </div>
            <input type="range" min={-2.5} max={3} step={0.5} value={z2} onChange={(e) => setZ2(Number(e.target.value))} className="w-full" />
          </label>
          <button
            onClick={() => dropGalton(150)}
            className="w-full rounded-xl bg-sky-400 py-2 font-bold text-slate-950 hover:bg-sky-300"
          >
            Drop 150 Beads ({galtonTotal} dropped)
          </button>
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
