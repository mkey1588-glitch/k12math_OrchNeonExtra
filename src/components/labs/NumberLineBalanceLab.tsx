import React, { useEffect, useState } from 'react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

export const NumberLineBalanceLab: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // add-sub-hop
  const [start, setStart] = useState(6);
  const [op, setOp] = useState<'+' | '-'>('+');
  const [jump, setJump] = useState(5);

  // clock-ruler
  const [hour, setHour] = useState(3);
  const [minute, setMinute] = useState(15);
  const [rulerStart, setRulerStart] = useState(2);
  const [pencilLen, setPencilLen] = useState(5);

  // integers-sub
  const [depth, setDepth] = useState(-3);
  const [posTokens, setPosTokens] = useState(3);
  const [negTokens, setNegTokens] = useState(2);

  const endVal = op === '+' ? start + jump : start - jump;

  useEffect(() => {
    if (variant === 'add-sub-hop') {
      if (op === '+' && start < 10 && endVal > 10) onCompleteQuest('g1-add-q1');
      if (op === '-' && start === 14 && endVal === 6) onCompleteQuest('g1-add-q2');
    } else if (variant === 'clock-ruler') {
      if (hour === 3 && minute === 35) onCompleteQuest('g2-measure-q1');
      if (rulerStart > 0 && pencilLen === 6) onCompleteQuest('g2-measure-q2');
    } else if (variant === 'integers-sub') {
      if (depth <= -5) onCompleteQuest('g6-int-q1');
    }
  }, [variant, op, start, endVal, hour, minute, rulerStart, pencilLen, depth, onCompleteQuest]);

  if (variant === 'clock-ruler') {
    const minAngle = (minute / 60) * 360 - 90;
    const hrAngle = (((hour % 12) + minute / 60) / 12) * 360 - 90;
    const endMark = rulerStart + pencilLen;

    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel space-y-5 rounded-2xl p-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {/* Analog Clock */}
            <div className="flex flex-col items-center rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="mb-2 text-xs font-bold tracking-wider text-amber-300 uppercase">
                Meadow Clock
              </div>
              <svg viewBox="0 0 200 200" className="h-44 w-44">
                <circle cx="100" cy="100" r="88" fill="#0F172A" stroke="#F5B749" strokeWidth="3" />
                {Array.from({ length: 12 }, (_, idx) => {
                  const n = idx + 1;
                  const a = ((n / 12) * 360 - 90) * (Math.PI / 180);
                  return (
                    <text
                      key={n}
                      x={100 + Math.cos(a) * 68}
                      y={104 + Math.sin(a) * 68}
                      textAnchor="middle"
                      fill="#E2E8F0"
                      fontSize="13"
                      fontWeight="700"
                    >
                      {n}
                    </text>
                  );
                })}
                {/* Hour hand */}
                <line
                  x1="100"
                  y1="100"
                  x2={100 + Math.cos((hrAngle * Math.PI) / 180) * 44}
                  y2={100 + Math.sin((hrAngle * Math.PI) / 180) * 44}
                  stroke="#F5B749"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Minute hand */}
                <line
                  x1="100"
                  y1="100"
                  x2={100 + Math.cos((minAngle * Math.PI) / 180) * 66}
                  y2={100 + Math.sin((minAngle * Math.PI) / 180) * 66}
                  stroke="#38BDF8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="100" r="5" fill="#FFFFFF" />
              </svg>
              <div className="mt-2 font-mono text-2xl font-bold text-white">
                {hour}:{minute.toString().padStart(2, '0')}
              </div>
            </div>

            {/* Broken Ruler */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
              <div>
                <div className="text-xs font-bold tracking-wider text-sky-300 uppercase">
                  Broken Ruler Challenge
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Count spaces between Start ({rulerStart} cm) and End ({endMark} cm)!
                </p>
              </div>
              <svg viewBox="0 0 320 110" className="my-3 w-full">
                {/* Pencil */}
                <rect
                  x={20 + rulerStart * 20}
                  y={22}
                  width={pencilLen * 20}
                  height={16}
                  rx={4}
                  fill="#F5B749"
                />
                <polygon
                  points={`${20 + endMark * 20},22 ${20 + endMark * 20 + 10},30 ${20 + endMark * 20},38`}
                  fill="#FDE68A"
                />
                {/* Ruler */}
                <rect x="14" y="48" width="292" height="36" rx={6} fill="#1E293B" stroke="#38BDF8" />
                {Array.from({ length: 15 }, (_, cm) => (
                  <g key={cm}>
                    <line
                      x1={20 + cm * 20}
                      y1="48"
                      x2={20 + cm * 20}
                      y2={cm % 5 === 0 ? 66 : 60}
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                    />
                    <text
                      x={20 + cm * 20}
                      y="78"
                      textAnchor="middle"
                      fill="#CBD5E1"
                      fontSize="9"
                      fontFamily="JetBrains Mono"
                    >
                      {cm}
                    </text>
                  </g>
                ))}
              </svg>
              <div className="rounded-xl bg-slate-900 p-2.5 text-center font-mono text-sm font-bold text-sky-200">
                <MathTex tex={`${endMark} - ${rulerStart} = ${pencilLen}\\text{ cm}`} />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Hour Hand</span>
                <span className="font-mono text-amber-300">{hour}</span>
              </div>
              <input type="range" min={1} max={12} step={1} value={hour} onChange={(e) => setHour(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Minute Hand (skip by 5s)</span>
                <span className="font-mono text-sky-300">:{minute.toString().padStart(2, '0')}</span>
              </div>
              <input type="range" min={0} max={55} step={5} value={minute} onChange={(e) => setMinute(Number(e.target.value))} className="w-full" />
            </label>
            <hr className="border-slate-800" />
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Ruler Start Mark</span>
                <span className="font-mono text-amber-300">{rulerStart} cm</span>
              </div>
              <input type="range" min={0} max={6} step={1} value={rulerStart} onChange={(e) => setRulerStart(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>True Pencil Length</span>
                <span className="font-mono text-emerald-300">{pencilLen} cm</span>
              </div>
              <input type="range" min={1} max={8} step={1} value={pencilLen} onChange={(e) => setPencilLen(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  if (variant === 'integers-sub') {
    const netTokens = posTokens - negTokens;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel grid gap-4 rounded-2xl p-5 sm:grid-cols-2">
          {/* Submarine Elevation Gauge */}
          <div className="flex flex-col items-center rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="mb-2 text-xs font-bold tracking-wider text-teal-300 uppercase">
              Sea Level Elevation Gauge
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-b from-sky-900/35 via-sky-950/40 to-indigo-950/90">
              {/* Sea surface line at 0 */}
              <div className="absolute right-0 left-0 top-1/2 border-t-2 border-dashed border-teal-400/70">
                <span className="ml-2 bg-slate-950/80 px-1.5 font-mono text-[10px] font-bold text-teal-300">
                  0 m Sea Level
                </span>
              </div>
              {/* Submarine / Balloon dot */}
              <div
                className="absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs font-bold shadow-lg transition-all duration-300"
                style={{
                  top: `${50 - (depth / 10) * 44}%`,
                  borderColor: depth >= 0 ? '#F5B749' : '#2DD4BF',
                  backgroundColor: depth >= 0 ? 'rgba(245,183,73,0.2)' : 'rgba(45,212,191,0.2)',
                  color: '#FFFFFF',
                }}
              >
                {depth >= 0 ? '🎈 Balloon' : '🚤 Sub'} {depth > 0 ? `+${depth}` : depth} m
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-300">
              Distance from 0 (|depth|): <strong className="font-mono text-amber-300">{Math.abs(depth)} m</strong>
            </div>
          </div>

          {/* Zero Pair Token Tray */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <div>
              <div className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                Zero Pair Token Lab
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Each (+1) and (-1) pair cancels to 0!
              </p>
            </div>
            <div className="my-3 flex flex-wrap gap-2">
              {Array.from({ length: posTokens }, (_, i) => (
                <span
                  key={`p-${i}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-400/25 font-mono text-xs font-bold text-amber-200 ring-1 ring-amber-400"
                >
                  +1
                </span>
              ))}
              {Array.from({ length: negTokens }, (_, i) => (
                <span
                  key={`n-${i}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-400/25 font-mono text-xs font-bold text-sky-200 ring-1 ring-sky-400"
                >
                  -1
                </span>
              ))}
            </div>
            <div className="space-y-2">
              <div className="rounded-xl bg-slate-900 p-2.5 text-center font-mono text-sm font-bold text-white">
                ({posTokens}) + (-{negTokens}) = {netTokens > 0 ? `+${netTokens}` : netTokens}
              </div>
              <button
                onClick={() => {
                  if (posTokens > 0 && negTokens > 0) {
                    soundEngine.playQuestComplete();
                    const pairs = Math.min(posTokens, negTokens);
                    setPosTokens((p) => p - pairs);
                    setNegTokens((n) => n - pairs);
                    onCompleteQuest('g6-int-q2');
                  }
                }}
                disabled={posTokens === 0 || negTokens === 0}
                className="w-full rounded-xl bg-teal-400 px-3 py-2 text-xs font-bold text-slate-950 transition hover:bg-teal-300 disabled:opacity-40"
              >
                Cancel Zero Pairs!
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Submarine / Balloon Elevation</span>
                <span className="font-mono text-teal-300">{depth} m</span>
              </div>
              <input type="range" min={-9} max={9} step={1} value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="w-full" />
            </label>
            <button
              onClick={() => {
                soundEngine.playClick();
                setDepth((d) => Math.min(9, d + 2));
              }}
              className="w-full rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 py-2 font-semibold text-amber-200 hover:bg-amber-400/25"
            >
              Drop 2kg Sandbag: Subtract (-2) → +2 m!
            </button>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => { soundEngine.playClick(); setPosTokens((v) => Math.min(8, v + 1)); }}
                className="rounded-xl bg-amber-400/20 py-2 font-bold text-amber-200 ring-1 ring-amber-400/40"
              >
                +1 Positive Orb
              </button>
              <button
                onClick={() => { soundEngine.playClick(); setNegTokens((v) => Math.min(8, v + 1)); }}
                className="rounded-xl bg-sky-400/20 py-2 font-bold text-sky-200 ring-1 ring-sky-400/40"
              >
                +1 Negative Orb
              </button>
            </div>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  // Default: add-sub-hop
  const maxTick = 20;
  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-amber-300 uppercase">
              Frog Number Line & Ten-Frame Bridge
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              <MathTex tex={`${start} ${op} ${jump} = ${endVal}`} />
            </h3>
          </div>
        </div>

        {/* Number Line SVG */}
        <svg viewBox="0 0 640 150" className="my-4 w-full">
          <line x1="25" y1="108" x2="615" y2="108" stroke="#475569" strokeWidth="3" />
          {Array.from({ length: maxTick + 1 }, (_, n) => {
            const x = 30 + (n / maxTick) * 580;
            const isTen = n === 10;
            return (
              <g key={n}>
                <line
                  x1={x}
                  y1={isTen ? 92 : 100}
                  x2={x}
                  y2={116}
                  stroke={isTen ? '#2DD4BF' : '#94A3B8'}
                  strokeWidth={isTen ? 3 : 1.5}
                />
                <text
                  x={x}
                  y={134}
                  textAnchor="middle"
                  fill={isTen ? '#2DD4BF' : '#CBD5E1'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                >
                  {n}
                </text>
              </g>
            );
          })}
          {/* Hop Arc */}
          {(() => {
            const x1 = 30 + (start / maxTick) * 580;
            const clampedEnd = Math.max(0, Math.min(maxTick, endVal));
            const x2 = 30 + (clampedEnd / maxTick) * 580;
            const mx = (x1 + x2) / 2;
            const archH = Math.max(24, Math.abs(x2 - x1) * 0.35);
            return (
              <>
                <path
                  d={`M ${x1} 102 Q ${mx} ${102 - archH}, ${x2} 102`}
                  fill="none"
                  stroke={op === '+' ? '#F5B749' : '#38BDF8'}
                  strokeWidth="3.5"
                />
                <circle cx={x1} cy="102" r="6" fill="#94A3B8" />
                <circle cx={x2} cy="102" r="8" fill={op === '+' ? '#F5B749' : '#38BDF8'} />
                <text
                  x={mx}
                  y={Math.max(18, 96 - archH * 0.6)}
                  textAnchor="middle"
                  fill={op === '+' ? '#FCD34D' : '#7DD3FC'}
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="JetBrains Mono"
                >
                  {op}{jump}
                </text>
              </>
            );
          })()}
        </svg>

        {/* Synchronized Ten-Frame Preview (up to 20) */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
          <div className="mb-2 text-[11px] font-semibold text-slate-400">
            Synchronized 20-Frame View ({Math.max(0, endVal)} glowing tokens)
          </div>
          <div className="grid grid-cols-10 gap-1.5">
            {Array.from({ length: 20 }, (_, i) => {
              const filled = i < endVal;
              const isStart = i < start && i < endVal;
              return (
                <div
                  key={i}
                  className={`h-6 rounded-md border transition ${
                    filled
                      ? isStart
                        ? 'border-amber-300 bg-amber-400/70'
                        : 'border-teal-300 bg-teal-400/70'
                      : 'border-slate-800 bg-slate-900'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { soundEngine.playClick(); setOp('+'); }}
              className={`rounded-xl border py-2 font-bold ${
                op === '+' ? 'border-amber-400 bg-amber-400/20 text-amber-200' : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              Add (+) Forward
            </button>
            <button
              onClick={() => { soundEngine.playClick(); setOp('-'); }}
              className={`rounded-xl border py-2 font-bold ${
                op === '-' ? 'border-sky-400 bg-sky-400/20 text-sky-200' : 'border-slate-800 bg-slate-900 text-slate-400'
              }`}
            >
              Subtract (−) Back
            </button>
          </div>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Start Position</span>
              <span className="font-mono text-amber-300">{start}</span>
            </div>
            <input type="range" min={0} max={18} step={1} value={start} onChange={(e) => setStart(Number(e.target.value))} className="w-full" />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Jump Size</span>
              <span className="font-mono text-sky-300">{jump}</span>
            </div>
            <input type="range" min={1} max={12} step={1} value={jump} onChange={(e) => setJump(Number(e.target.value))} className="w-full" />
          </label>
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
