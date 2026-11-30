import React, { useEffect, useMemo, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

export const AreaArrayLab: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // equal-groups & mult-div
  const [rows, setRows] = useState(4);
  const [cols, setCols] = useState(6);
  const [splitAt, setSplitAt] = useState(4);
  const [divMode, setDivMode] = useState(false);
  const [divGroups, setDivGroups] = useState(4);

  // area-perimeter clickable garden (8x6 grid)
  const [garden, setGarden] = useState<boolean[]>(() => {
    const g = Array(48).fill(false);
    for (let r = 1; r <= 3; r++) {
      for (let c = 2; c <= 5; c++) g[r * 8 + c] = true;
    }
    return g;
  });

  // box-model (2-digit x 2-digit)
  const [facA, setFacA] = useState(24);
  const [facB, setFacB] = useState(16);

  // algebra-tiles (x + a)(x + b)
  const [aTile, setATile] = useState(3);
  const [bTile, setBTile] = useState(2);

  // Garden area & perimeter computation
  const gardenMetrics = useMemo(() => {
    let area = 0;
    let perimeter = 0;
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 8; c++) {
        if (!garden[r * 8 + c]) continue;
        area++;
        if (r === 0 || !garden[(r - 1) * 8 + c]) perimeter++;
        if (r === 5 || !garden[(r + 1) * 8 + c]) perimeter++;
        if (c === 0 || !garden[r * 8 + (c - 1)]) perimeter++;
        if (c === 7 || !garden[r * 8 + (c + 1)]) perimeter++;
      }
    }
    return { area, perimeter };
  }, [garden]);

  // Quests
  useEffect(() => {
    if (variant === 'equal-groups') {
      if (rows === 4 && cols === 5) onCompleteQuest('g2-groups-q1');
    } else if (variant === 'mult-div') {
      if (rows === 6 && cols === 8 && splitAt === 5) onCompleteQuest('g3-mult-q1');
      if (divMode && divGroups === 4) onCompleteQuest('g3-mult-q2');
    } else if (variant === 'area-perimeter') {
      if (gardenMetrics.area === 12) onCompleteQuest('g3-area-q1');
      if (gardenMetrics.area === 12 && gardenMetrics.perimeter >= 16) onCompleteQuest('g3-area-q2');
    } else if (variant === 'box-model') {
      if (facA === 24 && facB === 16) onCompleteQuest('g4-box-q1');
      if (facA * facB > 1000) onCompleteQuest('g4-box-q2');
    } else if (variant === 'algebra-tiles') {
      if ((aTile === 3 && bTile === 4) || (aTile === 4 && bTile === 3)) onCompleteQuest('g9-poly-q1');
      if (aTile === bTile && aTile >= 2) onCompleteQuest('g9-poly-q2');
    }
  }, [
    variant,
    rows,
    cols,
    splitAt,
    divMode,
    divGroups,
    gardenMetrics,
    facA,
    facB,
    aTile,
    bTile,
    onCompleteQuest,
  ]);

  if (variant === 'area-perimeter') {
    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                Interactive Garden Tile Grid (Click Tiles!)
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                Turf Area vs. Wooden Fence Perimeter
              </h3>
            </div>
            <div className="flex gap-2 font-mono text-xs font-bold">
              <span className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-emerald-200">
                Area = {gardenMetrics.area} u²
              </span>
              <span className="rounded-xl border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-amber-200">
                Perimeter = {gardenMetrics.perimeter} u
              </span>
            </div>
          </div>

          <div className="my-4 grid grid-cols-8 gap-1.5 rounded-2xl border border-slate-800 bg-slate-950/75 p-4">
            {garden.map((filled, idx) => {
              const r = Math.floor(idx / 8);
              const c = idx % 8;
              const topFence = filled && (r === 0 || !garden[(r - 1) * 8 + c]);
              const botFence = filled && (r === 5 || !garden[(r + 1) * 8 + c]);
              const leftFence = filled && (c === 0 || !garden[r * 8 + (c - 1)]);
              const rightFence = filled && (c === 7 || !garden[r * 8 + (c + 1)]);
              return (
                <button
                  key={idx}
                  onClick={() => {
                    soundEngine.playClick();
                    setGarden((prev) => prev.map((v, i) => (i === idx ? !v : v)));
                  }}
                  className={`h-10 rounded-md transition ${
                    filled
                      ? 'bg-emerald-500/35 hover:bg-emerald-500/45'
                      : 'border border-slate-800/80 bg-slate-900/50 hover:bg-slate-800'
                  }`}
                  style={{
                    borderTop: topFence ? '3px solid #F5B749' : undefined,
                    borderBottom: botFence ? '3px solid #F5B749' : undefined,
                    borderLeft: leftFence ? '3px solid #F5B749' : undefined,
                    borderRight: rightFence ? '3px solid #F5B749' : undefined,
                  }}
                />
              );
            })}
          </div>
          <p className="text-xs text-slate-400">
            Orange borders show the outer fence (Perimeter). Try rearranging 12 green tiles into a long 2×6 strip vs. a 3×4 rectangle!
          </p>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-2.5 rounded-2xl p-4 text-xs">
            <div className="font-bold text-slate-200">Quick Layouts (12 Tiles)</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  const g = Array(48).fill(false);
                  for (let r = 1; r <= 3; r++) for (let c = 2; c <= 5; c++) g[r * 8 + c] = true;
                  setGarden(g);
                }}
                className="rounded-xl border border-slate-700 bg-slate-900 py-2 font-semibold text-slate-200 hover:border-amber-400/50"
              >
                3×4 Compact (P=14)
              </button>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  const g = Array(48).fill(false);
                  for (let r = 2; r <= 3; r++) for (let c = 1; c <= 6; c++) g[r * 8 + c] = true;
                  setGarden(g);
                }}
                className="rounded-xl border border-slate-700 bg-slate-900 py-2 font-semibold text-slate-200 hover:border-amber-400/50"
              >
                2×6 Long (P=16)
              </button>
            </div>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  if (variant === 'box-model') {
    const a10 = Math.floor(facA / 10) * 10;
    const a1 = facA % 10;
    const b10 = Math.floor(facB / 10) * 10;
    const b1 = facB % 10;
    const r1 = a10 * b10;
    const r2 = a1 * b10;
    const r3 = a10 * b1;
    const r4 = a1 * b1;

    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                4-Room Partial Products Area Box
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                <MathTex tex={`${facA} \\times ${facB} = ${facA * facB}`} />
              </h3>
            </div>
          </div>

          <div className="my-4 grid grid-cols-[auto_1fr_1fr] gap-2 text-center font-mono">
            <div />
            <div className="rounded-lg bg-slate-900 py-1.5 text-sm font-bold text-sky-300">{b10}</div>
            <div className="rounded-lg bg-slate-900 py-1.5 text-sm font-bold text-teal-300">{b1}</div>

            <div className="flex items-center justify-center rounded-lg bg-slate-900 px-3 text-sm font-bold text-amber-300">
              {a10}
            </div>
            <div className="rounded-xl border border-sky-400/40 bg-sky-500/15 p-5">
              <div className="text-[11px] text-slate-400">{a10} × {b10}</div>
              <div className="mt-1 text-2xl font-bold text-white">{r1}</div>
            </div>
            <div className="rounded-xl border border-teal-400/40 bg-teal-500/15 p-5">
              <div className="text-[11px] text-slate-400">{a10} × {b1}</div>
              <div className="mt-1 text-2xl font-bold text-white">{r3}</div>
            </div>

            <div className="flex items-center justify-center rounded-lg bg-slate-900 px-3 text-sm font-bold text-rose-300">
              {a1}
            </div>
            <div className="rounded-xl border border-amber-400/40 bg-amber-500/15 p-5">
              <div className="text-[11px] text-slate-400">{a1} × {b10}</div>
              <div className="mt-1 text-2xl font-bold text-white">{r2}</div>
            </div>
            <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 p-5">
              <div className="text-[11px] text-slate-400">{a1} × {b1}</div>
              <div className="mt-1 text-2xl font-bold text-white">{r4}</div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/75 p-3 text-center text-sm text-slate-200">
            <MathTex tex={`${r1} + ${r3} + ${r2} + ${r4} = ${facA * facB}`} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Factor A</span>
                <span className="font-mono text-amber-300">{facA}</span>
              </div>
              <input type="range" min={11} max={49} step={1} value={facA} onChange={(e) => setFacA(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Factor B</span>
                <span className="font-mono text-sky-300">{facB}</span>
              </div>
              <input type="range" min={11} max={49} step={1} value={facB} onChange={(e) => setFacB(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  if (variant === 'algebra-tiles') {
    const mid = aTile + bTile;
    const constTerm = aTile * bTile;
    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-sky-300 uppercase">
              Algebra Tile Rectangle Builder
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-white">
              <MathTex tex={`(x + ${aTile})(x + ${bTile}) = x^2 + ${mid}x + ${constTerm}`} />
            </h3>
          </div>

          <div className="my-4 grid grid-cols-[130px_1fr] gap-2">
            <div className="flex h-32 items-center justify-center rounded-xl border border-sky-400/50 bg-sky-500/20 font-mono text-xl font-bold text-sky-200">
              x²
            </div>
            <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${bTile}, minmax(0, 1fr))` }}>
              {Array.from({ length: bTile }, (_, i) => (
                <div
                  key={i}
                  className="flex h-32 items-center justify-center rounded-lg border border-teal-400/50 bg-teal-500/20 font-mono text-sm font-bold text-teal-200"
                >
                  x
                </div>
              ))}
            </div>
            <div className="grid gap-1.5">
              {Array.from({ length: aTile }, (_, i) => (
                <div
                  key={i}
                  className="flex h-8 items-center justify-center rounded-lg border border-teal-400/50 bg-teal-500/20 font-mono text-xs font-bold text-teal-200"
                >
                  x
                </div>
              ))}
            </div>
            <div
              className="grid gap-1.5"
              style={{
                gridTemplateColumns: `repeat(${bTile}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: aTile * bTile }, (_, i) => (
                <div
                  key={i}
                  className="flex h-8 items-center justify-center rounded-md border border-amber-400/50 bg-amber-400/25 font-mono text-xs font-bold text-amber-200"
                >
                  1
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/75 p-3 text-center text-xs text-slate-300">
            1 large <strong className="text-sky-300">x²</strong> square + ({aTile} + {bTile}) = <strong className="text-teal-300">{mid}x</strong> rods + ({aTile} × {bTile}) = <strong className="text-amber-300">{constTerm}</strong> unit squares
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Side Extension (+a)</span>
                <span className="font-mono text-amber-300">+{aTile}</span>
              </div>
              <input type="range" min={1} max={5} step={1} value={aTile} onChange={(e) => setATile(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Top Extension (+b)</span>
                <span className="font-mono text-teal-300">+{bTile}</span>
              </div>
              <input type="range" min={1} max={5} step={1} value={bTile} onChange={(e) => setBTile(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  // equal-groups OR mult-div
  const clampedSplit = Math.min(splitAt, cols - 1);
  const total = rows * cols;
  const divTargetTotal = 24;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-amber-300 uppercase">
              {divMode ? 'Fair-Share Division Groups' : 'Interactive Array & Distributive Slicer'}
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              {divMode ? (
                <MathTex tex={`${divTargetTotal} \\div ${divGroups} = ${divTargetTotal / divGroups}\\text{ per group}`} />
              ) : variant === 'equal-groups' ? (
                <MathTex tex={`${rows}\\text{ rows of }${cols} = ${total}`} />
              ) : (
                <MathTex
                  tex={`${rows} \\times ${cols} = (${rows}\\times ${clampedSplit}) + (${rows}\\times ${cols - clampedSplit}) = ${total}`}
                />
              )}
            </h3>
          </div>
          {!divMode && (
            <button
              onClick={() => {
                soundEngine.playClick();
                setRows(cols);
                setCols(rows);
                if (variant === 'equal-groups') onCompleteQuest('g2-groups-q2');
              }}
              className="flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/15 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-400/25"
            >
              <RotateCw className="h-3.5 w-3.5" />
              Rotate 90°
            </button>
          )}
        </div>

        {divMode ? (
          <div className="my-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {Array.from({ length: divGroups }, (_, g) => (
              <div key={g} className="rounded-xl border border-sky-400/35 bg-sky-500/10 p-3">
                <div className="mb-2 text-[11px] font-bold text-sky-300">Group {g + 1}</div>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: divTargetTotal / divGroups }, (_, k) => (
                    <span key={k} className="h-5 w-5 rounded-md bg-amber-400/80" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="my-5 flex items-center justify-center overflow-x-auto">
            <div className="inline-flex flex-col gap-1.5 rounded-2xl border border-slate-800 bg-slate-950/75 p-4">
              {Array.from({ length: rows }, (_, r) => (
                <div key={r} className="flex items-center gap-1.5">
                  {Array.from({ length: cols }, (_, c) => {
                    const isLeftPart = variant === 'mult-div' ? c < clampedSplit : true;
                    return (
                      <div
                        key={c}
                        className={`h-7 w-7 rounded-md transition ${
                          isLeftPart
                            ? 'bg-amber-400/80 ring-1 ring-amber-200/40'
                            : 'bg-sky-400/80 ring-1 ring-sky-200/40'
                        } ${variant === 'mult-div' && c === clampedSplit - 1 ? 'mr-2.5' : ''}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-xl bg-slate-950/75 p-2.5 text-center text-xs text-slate-300">
          {divMode
            ? `Sharing ${divTargetTotal} tiles equally into ${divGroups} groups puts ${divTargetTotal / divGroups} tiles in every group.`
            : `${rows} rows of ${cols} tiles = ${Array(rows).fill(cols).join(' + ')} = ${total}.`}
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          {variant === 'mult-div' && (
            <button
              onClick={() => {
                soundEngine.playClick();
                setDivMode((v) => !v);
              }}
              className={`w-full rounded-xl border py-2 font-bold ${
                divMode
                  ? 'border-sky-400 bg-sky-500/20 text-white'
                  : 'border-slate-700 bg-slate-900 text-slate-200'
              }`}
            >
              {divMode ? '← Back to Array Multiplication' : 'Switch to Division Sharing Mode'}
            </button>
          )}

          {divMode ? (
            <div className="space-y-2">
              <div className="font-semibold text-slate-200">Share 24 tiles into how many groups?</div>
              <div className="grid grid-cols-4 gap-2">
                {[2, 3, 4, 6].map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      soundEngine.playClick();
                      setDivGroups(g);
                    }}
                    className={`rounded-xl border py-2 font-mono font-bold ${
                      divGroups === g
                        ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                        : 'border-slate-800 bg-slate-900 text-slate-300'
                    }`}
                  >
                    ÷{g}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Rows</span>
                  <span className="font-mono text-amber-300">{rows}</span>
                </div>
                <input type="range" min={1} max={9} step={1} value={rows} onChange={(e) => setRows(Number(e.target.value))} className="w-full" />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Columns</span>
                  <span className="font-mono text-sky-300">{cols}</span>
                </div>
                <input type="range" min={2} max={10} step={1} value={cols} onChange={(e) => setCols(Number(e.target.value))} className="w-full" />
              </label>
              {variant === 'mult-div' && (
                <label className="block space-y-1">
                  <div className="flex justify-between font-semibold text-slate-200">
                    <span>Distributive Split Column</span>
                    <span className="font-mono text-emerald-300">{clampedSplit} + {cols - clampedSplit}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={Math.max(1, cols - 1)}
                    step={1}
                    value={clampedSplit}
                    onChange={(e) => setSplitAt(Number(e.target.value))}
                    className="w-full"
                  />
                </label>
              )}
            </>
          )}
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
