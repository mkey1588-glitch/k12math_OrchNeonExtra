import React, { useEffect, useState } from 'react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

export const VectorMatrixLab: React.FC<LabComponentProps> = ({
  concept,
  completedQuests,
  onCompleteQuest,
}) => {
  const [tab, setTab] = useState<'vectors' | 'matrix'>('vectors');

  // Vector Flight
  const [ux, setUx] = useState(3);
  const [uy, setUy] = useState(1);
  const [vx, setVx] = useState(0);
  const [vy, setVy] = useState(3);

  // Matrix Warper: [[ix, jx], [iy, jy]]
  const [ix, setIx] = useState(1);
  const [iy, setIy] = useState(0);
  const [jx, setJx] = useState(0);
  const [jy, setJy] = useState(1);
  const [rotated90, setRotated90] = useState(false);

  const rx = ux + vx;
  const ry = uy + vy;
  const magR = Math.hypot(rx, ry);
  const dot = ux * vx + uy * vy;
  const det = ix * jy - jx * iy;

  useEffect(() => {
    if (tab === 'vectors' && dot === 0 && Math.hypot(ux, uy) > 0 && Math.hypot(vx, vy) > 0) {
      onCompleteQuest('g11-vec-q1');
    }
    if (tab === 'matrix' && (rotated90 || Math.abs(det) >= 2)) {
      onCompleteQuest('g11-vec-q2');
    }
  }, [tab, dot, ux, uy, vx, vy, rotated90, det, onCompleteQuest]);

  const toSvg = (x: number, y: number) => ({ sx: 190 + x * 24, sy: 140 - y * 24 });

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-indigo-300 uppercase">
              {tab === 'vectors' ? 'Airplane + Crosswind Vector Lab' : '2×2 Matrix Space Warper'}
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              {tab === 'vectors' ? (
                <MathTex
                  tex={`\\vec{u}+\\vec{v} = \\langle ${rx}, ${ry} \\rangle \\quad |\\vec{u}+\\vec{v}|=${magR.toFixed(2)} \\quad \\vec{u}\\cdot\\vec{v}=${dot}`}
                />
              ) : (
                <MathTex
                  tex={`\\det\\begin{bmatrix}${ix} & ${jx}\\\\ ${iy} & ${jy}\\end{bmatrix} = ${det.toFixed(1)}`}
                />
              )}
            </h3>
          </div>
          <div className="flex rounded-xl border border-slate-700 bg-slate-900 p-1 text-xs">
            <button
              onClick={() => { soundEngine.playClick(); setTab('vectors'); }}
              className={`rounded-lg px-2.5 py-1 font-bold ${tab === 'vectors' ? 'bg-indigo-500/30 text-white' : 'text-slate-400'}`}
            >
              Vectors
            </button>
            <button
              onClick={() => { soundEngine.playClick(); setTab('matrix'); }}
              className={`rounded-lg px-2.5 py-1 font-bold ${tab === 'matrix' ? 'bg-amber-400/25 text-amber-200' : 'text-slate-400'}`}
            >
              Matrix Space
            </button>
          </div>
        </div>

        <svg viewBox="0 0 380 280" className="w-full rounded-xl border border-slate-800 bg-slate-950/75">
          {/* Background grid */}
          {Array.from({ length: 13 }, (_, k) => {
            const g = k - 6;
            return (
              <g key={g}>
                <line x1={190 + g * 24} y1="0" x2={190 + g * 24} y2="280" stroke="rgba(148,163,184,0.1)" />
                <line x1="0" y1={140 - g * 24} x2="380" y2={140 - g * 24} stroke="rgba(148,163,184,0.1)" />
              </g>
            );
          })}
          <line x1="0" y1="140" x2="380" y2="140" stroke="#64748B" strokeWidth="1.5" />
          <line x1="190" y1="0" x2="190" y2="280" stroke="#64748B" strokeWidth="1.5" />

          {tab === 'vectors' ? (
            (() => {
              const o = toSvg(0, 0);
              const uEnd = toSvg(ux, uy);
              const rEnd = toSvg(rx, ry);
              return (
                <>
                  {/* Jet u */}
                  <line x1={o.sx} y1={o.sy} x2={uEnd.sx} y2={uEnd.sy} stroke="#38BDF8" strokeWidth="3.5" />
                  <circle cx={uEnd.sx} cy={uEnd.sy} r="5" fill="#38BDF8" />
                  {/* Wind v tip-to-tail */}
                  <line x1={uEnd.sx} y1={uEnd.sy} x2={rEnd.sx} y2={rEnd.sy} stroke="#2DD4BF" strokeWidth="3.5" strokeDasharray="5 3" />
                  {/* Resultant */}
                  <line x1={o.sx} y1={o.sy} x2={rEnd.sx} y2={rEnd.sy} stroke="#F5B749" strokeWidth="4" />
                  <circle cx={rEnd.sx} cy={rEnd.sy} r="6" fill="#F5B749" />
                </>
              );
            })()
          ) : (
            (() => {
              const o = toSvg(0, 0);
              const pI = toSvg(ix, iy);
              const pJ = toSvg(jx, jy);
              const pIJ = toSvg(ix + jx, iy + jy);
              return (
                <>
                  {/* Transformed Unit Square */}
                  <polygon
                    points={`${o.sx},${o.sy} ${pI.sx},${pI.sy} ${pIJ.sx},${pIJ.sy} ${pJ.sx},${pJ.sy}`}
                    fill={det >= 0 ? 'rgba(245,183,73,0.28)' : 'rgba(244,114,182,0.28)'}
                    stroke="#F5B749"
                    strokeWidth="2"
                  />
                  <line x1={o.sx} y1={o.sy} x2={pI.sx} y2={pI.sy} stroke="#F43F5E" strokeWidth="3.5" />
                  <circle cx={pI.sx} cy={pI.sy} r="5" fill="#F43F5E" />
                  <line x1={o.sx} y1={o.sy} x2={pJ.sx} y2={pJ.sy} stroke="#2DD4BF" strokeWidth="3.5" />
                  <circle cx={pJ.sx} cy={pJ.sy} r="5" fill="#2DD4BF" />
                </>
              );
            })()
          )}
        </svg>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          {tab === 'vectors' ? (
            <>
              <div className="font-bold text-sky-300">Jet Velocity u = ({ux}, {uy})</div>
              <div className="grid grid-cols-2 gap-2">
                <input type="range" min={-4} max={4} step={1} value={ux} onChange={(e) => setUx(Number(e.target.value))} />
                <input type="range" min={-4} max={4} step={1} value={uy} onChange={(e) => setUy(Number(e.target.value))} />
              </div>
              <div className="font-bold text-teal-300">Crosswind v = ({vx}, {vy})</div>
              <div className="grid grid-cols-2 gap-2">
                <input type="range" min={-4} max={4} step={1} value={vx} onChange={(e) => setVx(Number(e.target.value))} />
                <input type="range" min={-4} max={4} step={1} value={vy} onChange={(e) => setVy(Number(e.target.value))} />
              </div>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setUx(3);
                  setUy(0);
                  setVx(0);
                  setVy(4);
                }}
                className="w-full rounded-xl border border-amber-400/40 bg-amber-400/15 py-2 font-bold text-amber-200"
              >
                Preset: Perpendicular 3-4-5 Flight
              </button>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    // Multiply current matrix by 90 deg rotation [[0,-1],[1,0]]
                    setIx(-iy);
                    setIy(ix);
                    setJx(-jy);
                    setJy(jx);
                    setRotated90(true);
                  }}
                  className="rounded-xl bg-indigo-500/25 py-2 font-bold text-indigo-100 ring-1 ring-indigo-400/40"
                >
                  Rotate 90° (× i)
                </button>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setIx(2);
                    setIy(0);
                    setJx(1);
                    setJy(1.5);
                  }}
                  className="rounded-xl bg-amber-400/20 py-2 font-bold text-amber-200 ring-1 ring-amber-400/40"
                >
                  Shear & Scale (det=3)
                </button>
              </div>
              <label className="block space-y-1">
                <span className="font-semibold text-rose-300">î = ({ix}, {iy})</span>
                <div className="grid grid-cols-2 gap-2">
                  <input type="range" min={-3} max={3} step={0.5} value={ix} onChange={(e) => setIx(Number(e.target.value))} />
                  <input type="range" min={-3} max={3} step={0.5} value={iy} onChange={(e) => setIy(Number(e.target.value))} />
                </div>
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-teal-300">ĵ = ({jx}, {jy})</span>
                <div className="grid grid-cols-2 gap-2">
                  <input type="range" min={-3} max={3} step={0.5} value={jx} onChange={(e) => setJx(Number(e.target.value))} />
                  <input type="range" min={-3} max={3} step={0.5} value={jy} onChange={(e) => setJy(Number(e.target.value))} />
                </div>
              </label>
            </>
          )}
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
