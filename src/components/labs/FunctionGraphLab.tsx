import React, { useEffect, useRef, useState } from 'react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

const COSMIC_SCALES: Record<number, string> = {
  [-9]: 'DNA Helix Width (1 nm)',
  [-6]: 'Human Red Blood Cell (1 μm)',
  [-3]: 'Grain of Sand (1 mm)',
  0: 'Human Step (1 m)',
  3: 'Mountain Height (1 km)',
  7: 'Diameter of Earth (10⁷ m)',
  11: 'Earth to Sun (1.5 × 10¹¹ m)',
  21: 'Milky Way Galaxy (10²¹ m)',
};

export const FunctionGraphLab: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // linear
  const [m, setM] = useState(1.5);
  const [b, setB] = useState(1);

  // systems
  const [m1, setM1] = useState(2);
  const [b1, setB1] = useState(1);
  const [m2, setM2] = useState(-1);
  const [b2, setB2] = useState(7);

  // quadratic
  const [aQuad, setAQuad] = useState(-1);
  const [hQuad, setHQuad] = useState(1);
  const [kQuad, setKQuad] = useState(4);

  // exponents
  const [expBase, setExpBase] = useState(1.8);
  const [cosmicPow, setCosmicPow] = useState(0);

  // exp-log
  const [logBase, setLogBase] = useState(2);
  const [tPoint, setTPoint] = useState(2);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const denom = m1 - m2;
  const hasUniqueCross = Math.abs(denom) > 0.001;
  const ix = hasUniqueCross ? (b2 - b1) / denom : 0;
  const iy = hasUniqueCross ? m1 * ix + b1 : 0;

  useEffect(() => {
    if (variant === 'linear') {
      if (m === 2 && b === -1) onCompleteQuest('g8-slope-q1');
      if (m === 0) onCompleteQuest('g8-slope-q2');
    } else if (variant === 'systems') {
      if (hasUniqueCross && Math.abs(ix - Math.round(ix)) < 0.01 && Math.abs(iy - Math.round(iy)) < 0.01) {
        onCompleteQuest('g8-sys-q1');
      }
      if (!hasUniqueCross && b1 !== b2) onCompleteQuest('g8-sys-q2');
    } else if (variant === 'quadratic') {
      if (aQuad < 0 && hQuad === 2 && kQuad === 4) onCompleteQuest('g9-quad-q1');
      if (kQuad === 0) onCompleteQuest('g9-quad-q2');
    } else if (variant === 'exponents') {
      if (expBase === 2) onCompleteQuest('g8-exp-q1');
      if (cosmicPow <= -5) onCompleteQuest('g8-exp-q2');
    } else if (variant === 'exp-log') {
      if (logBase === 2 && tPoint === 3) onCompleteQuest('g11-log-q1');
      if (Math.abs(logBase - Math.E) < 0.15) onCompleteQuest('g11-log-q2');
    }
  }, [
    variant,
    m,
    b,
    hasUniqueCross,
    ix,
    iy,
    b1,
    b2,
    aQuad,
    hQuad,
    kQuad,
    expBase,
    cosmicPow,
    logBase,
    tPoint,
    onCompleteQuest,
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 600;
    const H = 340;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    const xMin = variant === 'exp-log' || variant === 'exponents' ? -2 : -6;
    const xMax = variant === 'exp-log' || variant === 'exponents' ? 10 : 6;
    const yMin = variant === 'exp-log' || variant === 'exponents' ? -3 : -5;
    const yMax = variant === 'exp-log' || variant === 'exponents' ? 11 : 9;

    const toX = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
    const toY = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H;

    // Grid
    ctx.strokeStyle = 'rgba(148,163,184,0.12)';
    ctx.lineWidth = 1;
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      ctx.beginPath();
      ctx.moveTo(toX(x), 0);
      ctx.lineTo(toX(x), H);
      ctx.stroke();
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      ctx.beginPath();
      ctx.moveTo(0, toY(y));
      ctx.lineTo(W, toY(y));
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(W, toY(0));
    ctx.moveTo(toX(0), 0);
    ctx.lineTo(toX(0), H);
    ctx.stroke();

    const drawCurve = (fn: (x: number) => number | null, color: string, dashed = false) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.setLineDash(dashed ? [6, 5] : []);
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= 260; i++) {
        const x = xMin + (i / 260) * (xMax - xMin);
        const y = fn(x);
        if (y === null || !Number.isFinite(y) || y < yMin - 4 || y > yMax + 4) {
          started = false;
          continue;
        }
        if (!started) {
          ctx.moveTo(toX(x), toY(y));
          started = true;
        } else {
          ctx.lineTo(toX(x), toY(y));
        }
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };

    if (variant === 'linear') {
      drawCurve((x) => m * x + b, '#38BDF8');
      // Rise/Run triangle from (0, b) to (2, 2m+b)
      ctx.strokeStyle = '#F5B749';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(b));
      ctx.lineTo(toX(2), toY(b));
      ctx.lineTo(toX(2), toY(2 * m + b));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#F5B749';
      ctx.beginPath();
      ctx.arc(toX(0), toY(b), 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (variant === 'systems') {
      drawCurve((x) => m1 * x + b1, '#38BDF8');
      drawCurve((x) => m2 * x + b2, '#2DD4BF');
      if (hasUniqueCross) {
        ctx.fillStyle = '#F5B749';
        ctx.beginPath();
        ctx.arc(toX(ix), toY(iy), 8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (variant === 'quadratic') {
      drawCurve((x) => aQuad * Math.pow(x - hQuad, 2) + kQuad, '#F5B749');
      // Axis of symmetry
      ctx.strokeStyle = 'rgba(56,189,248,0.45)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(toX(hQuad), 0);
      ctx.lineTo(toX(hQuad), H);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(toX(hQuad), toY(kQuad), 7, 0, Math.PI * 2);
      ctx.fill();
    } else if (variant === 'exponents') {
      drawCurve((x) => 2 * x + 1, '#94A3B8', true);
      drawCurve((x) => Math.pow(expBase, x), '#F5B749');
    } else if (variant === 'exp-log') {
      drawCurve((x) => x, 'rgba(148,163,184,0.45)', true);
      drawCurve((x) => Math.pow(logBase, x), '#38BDF8');
      drawCurve((x) => (x > 0.02 ? Math.log(x) / Math.log(logBase) : null), '#F5B749');

      const yPt = Math.pow(logBase, tPoint);
      ctx.strokeStyle = 'rgba(244,114,182,0.5)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(toX(tPoint), toY(yPt));
      ctx.lineTo(toX(yPt), toY(tPoint));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(toX(tPoint), toY(yPt), 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F5B749';
      ctx.beginPath();
      ctx.arc(toX(yPt), toY(tPoint), 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [variant, m, b, m1, b1, m2, b2, hasUniqueCross, ix, iy, aQuad, hQuad, kQuad, expBase, logBase, tPoint]);

  const cosmicKeys = Object.keys(COSMIC_SCALES).map(Number).sort((a, b) => a - b);
  const nearestCosmic = cosmicKeys.reduce((prev, curr) =>
    Math.abs(curr - cosmicPow) < Math.abs(prev - cosmicPow) ? curr : prev
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 px-4 py-3">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-sky-300 uppercase">
              Interactive Function Plotter
            </span>
            <h3 className="font-display text-base font-bold text-white">
              {variant === 'linear' && <MathTex tex={`y = ${m}x ${b >= 0 ? `+ ${b}` : b}`} />}
              {variant === 'systems' && (
                <span>
                  {hasUniqueCross
                    ? `Crossing Beacon: (${ix.toFixed(1)}, ${iy.toFixed(1)})`
                    : b1 === b2
                      ? 'Coincident Lines (∞ Solutions)'
                      : 'Parallel Lines (0 Solutions)'}
                </span>
              )}
              {variant === 'quadratic' && (
                <MathTex tex={`y = ${aQuad}(x - ${hQuad})^2 ${kQuad >= 0 ? `+ ${kQuad}` : kQuad}`} />
              )}
              {variant === 'exponents' && <MathTex tex={`y = ${expBase}^x \\text{ vs. } y = 2x + 1`} />}
              {variant === 'exp-log' && (
                <MathTex tex={`y = ${logBase.toFixed(2)}^x \\iff y = \\log_{${logBase.toFixed(2)}}(x)`} />
              )}
            </h3>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center bg-[#060A13]/80 p-2">
          <canvas ref={canvasRef} className="h-auto w-full max-w-[600px]" />
        </div>

        {variant === 'exponents' && (
          <div className="border-t border-slate-800/80 bg-slate-950/70 px-4 py-2.5 text-xs text-slate-300">
            Cosmic Scale <strong className="font-mono text-amber-300">10^{cosmicPow} m</strong>:{' '}
            {COSMIC_SCALES[nearestCosmic]}
          </div>
        )}
        {variant === 'exp-log' && (
          <div className="border-t border-slate-800/80 bg-slate-950/70 px-4 py-2.5 text-xs text-slate-300">
            Mirror Twin across <MathTex tex="y = x" />:{' '}
            <strong className="text-sky-300">({tPoint}, {Math.pow(logBase, tPoint).toFixed(2)})</strong> ↔{' '}
            <strong className="text-amber-300">({Math.pow(logBase, tPoint).toFixed(2)}, {tPoint})</strong>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          {variant === 'linear' && (
            <>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Slope (m)</span>
                  <span className="font-mono text-sky-300">{m}</span>
                </div>
                <input type="range" min={-3} max={4} step={0.5} value={m} onChange={(e) => setM(Number(e.target.value))} className="w-full" />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>y-Intercept (b)</span>
                  <span className="font-mono text-amber-300">{b}</span>
                </div>
                <input type="range" min={-4} max={5} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full" />
              </label>
            </>
          )}

          {variant === 'systems' && (
            <>
              <div className="font-bold text-sky-300">Line 1: y = {m1}x + ({b1})</div>
              <div className="grid grid-cols-2 gap-2">
                <input type="range" min={-3} max={3} step={1} value={m1} onChange={(e) => setM1(Number(e.target.value))} />
                <input type="range" min={-4} max={7} step={1} value={b1} onChange={(e) => setB1(Number(e.target.value))} />
              </div>
              <div className="font-bold text-teal-300">Line 2: y = {m2}x + ({b2})</div>
              <div className="grid grid-cols-2 gap-2">
                <input type="range" min={-3} max={3} step={1} value={m2} onChange={(e) => setM2(Number(e.target.value))} />
                <input type="range" min={-4} max={7} step={1} value={b2} onChange={(e) => setB2(Number(e.target.value))} />
              </div>
            </>
          )}

          {variant === 'quadratic' && (
            <>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Curvature (a)</span>
                  <span className="font-mono text-amber-300">{aQuad}</span>
                </div>
                <input type="range" min={-2} max={2} step={0.5} value={aQuad} onChange={(e) => { const v = Number(e.target.value); setAQuad(v === 0 ? 0.5 : v); }} className="w-full" />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Vertex X (h)</span>
                  <span className="font-mono text-sky-300">{hQuad}</span>
                </div>
                <input type="range" min={-4} max={4} step={1} value={hQuad} onChange={(e) => setHQuad(Number(e.target.value))} className="w-full" />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Vertex Height (k)</span>
                  <span className="font-mono text-pink-300">{kQuad}</span>
                </div>
                <input type="range" min={-3} max={6} step={1} value={kQuad} onChange={(e) => setKQuad(Number(e.target.value))} className="w-full" />
              </label>
            </>
          )}

          {variant === 'exponents' && (
            <>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Exponential Base (b)</span>
                  <span className="font-mono text-amber-300">{expBase}</span>
                </div>
                <input type="range" min={1.2} max={3} step={0.2} value={expBase} onChange={(e) => setExpBase(Number(e.target.value))} className="w-full" />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Cosmic Powers of 10 (10ⁿ)</span>
                  <span className="font-mono text-sky-300">10^{cosmicPow}</span>
                </div>
                <input type="range" min={-9} max={21} step={1} value={cosmicPow} onChange={(e) => setCosmicPow(Number(e.target.value))} className="w-full" />
              </label>
            </>
          )}

          {variant === 'exp-log' && (
            <>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Base (b)</span>
                  <span className="font-mono text-sky-300">{logBase.toFixed(2)}</span>
                </div>
                <input type="range" min={1.5} max={3.5} step={0.1} value={logBase} onChange={(e) => setLogBase(Number(e.target.value))} className="w-full" />
              </label>
              <button
                onClick={() => { soundEngine.playClick(); setLogBase(Math.E); }}
                className="w-full rounded-xl border border-indigo-400/40 bg-indigo-500/20 py-2 font-bold text-indigo-200 hover:bg-indigo-500/30"
              >
                Base e (2.718)
              </button>
              <label className="block space-y-1">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Reflection Point (t)</span>
                  <span className="font-mono text-amber-300">{tPoint}</span>
                </div>
                <input type="range" min={0} max={3} step={0.5} value={tPoint} onChange={(e) => setTPoint(Number(e.target.value))} className="w-full" />
              </label>
            </>
          )}
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
