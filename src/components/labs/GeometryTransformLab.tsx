import React, { useEffect, useState } from 'react';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

export const GeometryTransformLab: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // angles
  const [angle, setAngle] = useState(55);
  const [showSupplement, setShowSupplement] = useState(false);

  // circles-pi
  const [diameter, setDiameter] = useState(4);
  const [rollPct, setRollPct] = useState(65);
  const [sectors, setSectors] = useState(12);
  const [unfolded, setUnfolded] = useState(false);

  // pythagorean
  const [legA, setLegA] = useState(3);
  const [legB, setLegB] = useState(4);
  const [pourPct, setPourPct] = useState(30);

  // transformations
  const [tx, setTx] = useState(1);
  const [ty, setTy] = useState(0);
  const [rotDeg, setRotDeg] = useState(0);
  const [reflectX, setReflectX] = useState(false);
  const [scaleK, setScaleK] = useState(1);

  // right-trig
  const [trigAngle, setTrigAngle] = useState(35);
  const [groundDist, setGroundDist] = useState(80);

  // Quest checks
  useEffect(() => {
    if (variant === 'angles') {
      if (angle === 90) onCompleteQuest('g4-angles-q1');
      if (angle >= 95 && angle <= 170 && showSupplement) onCompleteQuest('g4-angles-q2');
    } else if (variant === 'circles-pi') {
      if (rollPct === 100) onCompleteQuest('g7-pi-q1');
      if (sectors >= 24 && unfolded) onCompleteQuest('g7-pi-q2');
    } else if (variant === 'pythagorean') {
      if (legA === 3 && legB === 4) onCompleteQuest('g8-pyth-q1');
      if (pourPct === 100) onCompleteQuest('g8-pyth-q2');
    } else if (variant === 'transformations') {
      if (reflectX) onCompleteQuest('g8-trans-q1');
      if (rotDeg === 90 && scaleK === 1.5) onCompleteQuest('g8-trans-q2');
    } else if (variant === 'right-trig') {
      if (trigAngle === 45) onCompleteQuest('g10-trig-q1');
      if (trigAngle === 30) onCompleteQuest('g10-trig-q2');
    }
  }, [
    variant,
    angle,
    showSupplement,
    rollPct,
    sectors,
    unfolded,
    legA,
    legB,
    pourPct,
    reflectX,
    rotDeg,
    scaleK,
    trigAngle,
    onCompleteQuest,
  ]);

  if (variant === 'angles') {
    const kind =
      angle === 90
        ? 'Right Angle'
        : angle === 180
          ? 'Straight Angle'
          : angle < 90
            ? 'Acute Angle'
            : angle < 180
              ? 'Obtuse Angle'
              : 'Reflex Angle';
    const rad = (angle * Math.PI) / 180;
    const rx = 160 + Math.cos(-rad) * 105;
    const ry = 145 + Math.sin(-rad) * 105;

    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                Precision Brass Protractor
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                {angle}° — <span className="text-sky-300">{kind}</span>
              </h3>
            </div>
            {showSupplement && angle <= 180 && (
              <div className="rounded-xl border border-pink-400/40 bg-pink-500/15 px-3 py-1 font-mono text-xs font-bold text-pink-200">
                Supplement = {180 - angle}°
              </div>
            )}
          </div>

          <svg viewBox="0 0 320 190" className="my-2 w-full">
            <path d="M 45 145 A 115 115 0 0 1 275 145 Z" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            {[0, 30, 45, 60, 90, 120, 135, 150, 180].map((deg) => {
              const r = (deg * Math.PI) / 180;
              return (
                <g key={deg}>
                  <line
                    x1={160 + Math.cos(-r) * 105}
                    y1={145 + Math.sin(-r) * 105}
                    x2={160 + Math.cos(-r) * 115}
                    y2={145 + Math.sin(-r) * 115}
                    stroke="#64748B"
                    strokeWidth="2"
                  />
                  <text
                    x={160 + Math.cos(-r) * 126}
                    y={148 + Math.sin(-r) * 126}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="9"
                    fontFamily="JetBrains Mono"
                  >
                    {deg}°
                  </text>
                </g>
              );
            })}
            {/* Supplement wedge */}
            {showSupplement && angle <= 180 && (
              <path
                d={`M 160 145 L 45 145 A 115 115 0 0 1 ${160 + Math.cos(-rad) * 115} ${145 + Math.sin(-rad) * 115} Z`}
                fill="rgba(244,114,182,0.18)"
              />
            )}
            {/* Active wedge */}
            <path
              d={`M 160 145 L 265 145 A 105 105 0 ${angle > 180 ? 1 : 0} 0 ${rx} ${ry} Z`}
              fill="rgba(245,183,73,0.25)"
            />
            <line x1="160" y1="145" x2="275" y2="145" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="160" y1="145" x2={rx} y2={ry} stroke="#F5B749" strokeWidth="4" strokeLinecap="round" />
            <circle cx="160" cy="145" r="6" fill="#FFFFFF" />
          </svg>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Laser Ray Angle</span>
                <span className="font-mono text-amber-300">{angle}°</span>
              </div>
              <input type="range" min={5} max={180} step={5} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full" />
            </label>
            <button
              onClick={() => { soundEngine.playClick(); setShowSupplement((v) => !v); }}
              className={`w-full rounded-xl border py-2 font-bold ${
                showSupplement ? 'border-pink-400 bg-pink-500/20 text-pink-200' : 'border-slate-700 bg-slate-900 text-slate-300'
              }`}
            >
              {showSupplement ? 'Hide 180° Supplement' : 'Show Supplement (180° − θ)'}
            </button>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  if (variant === 'circles-pi') {
    const circumference = Math.PI * diameter;
    const radius = diameter / 2;
    const area = Math.PI * radius * radius;
    const rolledDist = (rollPct / 100) * circumference;

    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-teal-300 uppercase">
              Rolling Wheel Unroller & Sector-to-Rectangle Proof
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              <MathTex tex={`d = ${diameter} \\implies C = \\pi d \\approx ${circumference.toFixed(2)}, \\quad A = \\pi r^2 \\approx ${area.toFixed(2)}`} />
            </h3>
          </div>

          {/* Rolling Wheel Track */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
            <svg viewBox="0 0 420 90" className="w-full">
              <line x1="20" y1="68" x2="400" y2="68" stroke="#475569" strokeWidth="3" />
              <line
                x1="30"
                y1="68"
                x2={30 + (rolledDist / (Math.PI * 5)) * 340}
                y2="68"
                stroke="#2DD4BF"
                strokeWidth="5"
              />
              {(() => {
                const cx = 30 + (rolledDist / (Math.PI * 5)) * 340;
                const rPx = 22;
                const spinRad = (rollPct / 100) * Math.PI * 2;
                return (
                  <g transform={`translate(${cx}, ${68 - rPx})`}>
                    <circle r={rPx} fill="rgba(45,212,191,0.18)" stroke="#2DD4BF" strokeWidth="2.5" />
                    <line
                      x1="0"
                      y1="0"
                      x2={Math.sin(spinRad) * rPx}
                      y2={Math.cos(spinRad) * rPx}
                      stroke="#F5B749"
                      strokeWidth="2.5"
                    />
                    <circle cx={Math.sin(spinRad) * rPx} cy={Math.cos(spinRad) * rPx} r="3.5" fill="#F5B749" />
                  </g>
                );
              })()}
              <text x="30" y="84" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono">
                Unrolled: {rolledDist.toFixed(2)} ({(rolledDist / diameter).toFixed(2)} × d)
              </text>
            </svg>
          </div>

          {/* Sector Unfolder */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-3">
            <div className="mb-1 text-xs font-semibold text-slate-300">
              {unfolded
                ? `Unfolded ${sectors} wedges → Rectangle of width πr ≈ ${(Math.PI * radius).toFixed(2)} and height r = ${radius}`
                : `${sectors} Circle Wedges (Click "Unfold Into Rectangle" on the right!)`}
            </div>
            <svg viewBox="0 0 360 110" className="w-full">
              {unfolded
                ? Array.from({ length: sectors }, (_, i) => {
                    const w = 260 / (sectors / 2);
                    const isTop = i % 2 === 0;
                    const idx = Math.floor(i / 2);
                    const xBase = 50 + idx * w + (isTop ? 0 : w / 2);
                    return (
                      <polygon
                        key={i}
                        points={
                          isTop
                            ? `${xBase},20 ${xBase + w},20 ${xBase + w / 2},90`
                            : `${xBase},90 ${xBase + w},90 ${xBase + w / 2},20`
                        }
                        fill={isTop ? '#38BDF8' : '#F5B749'}
                        fillOpacity="0.72"
                        stroke="#0F172A"
                        strokeWidth="1"
                      />
                    );
                  })
                : Array.from({ length: sectors }, (_, i) => {
                    const a0 = (i / sectors) * Math.PI * 2;
                    const a1 = ((i + 1) / sectors) * Math.PI * 2;
                    const r = 45;
                    return (
                      <path
                        key={i}
                        d={`M 180 55 L ${180 + Math.cos(a0) * r} ${55 + Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${180 + Math.cos(a1) * r} ${55 + Math.sin(a1) * r} Z`}
                        fill={i % 2 === 0 ? '#38BDF8' : '#F5B749'}
                        fillOpacity="0.78"
                        stroke="#0F172A"
                        strokeWidth="1"
                      />
                    );
                  })}
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Wheel Diameter (d)</span>
                <span className="font-mono text-teal-300">{diameter}</span>
              </div>
              <input type="range" min={2} max={5} step={1} value={diameter} onChange={(e) => setDiameter(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Roll Wheel (% of 1 turn)</span>
                <span className="font-mono text-amber-300">{rollPct}%</span>
              </div>
              <input type="range" min={0} max={100} step={5} value={rollPct} onChange={(e) => setRollPct(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Circle Wedge Slices</span>
                <span className="font-mono text-sky-300">{sectors}</span>
              </div>
              <input type="range" min={6} max={32} step={2} value={sectors} onChange={(e) => setSectors(Number(e.target.value))} className="w-full" />
            </label>
            <button
              onClick={() => { soundEngine.playClick(); setUnfolded((v) => !v); }}
              className="w-full rounded-xl bg-amber-400 py-2 font-bold text-slate-950 hover:bg-amber-300"
            >
              {unfolded ? 'Refold Into Circle' : 'Unfold Into πr × r Rectangle'}
            </button>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  if (variant === 'pythagorean') {
    const c = Math.hypot(legA, legB);
    const a2 = legA * legA;
    const b2 = legB * legB;
    const c2 = a2 + b2;
    const drainRatio = 1 - pourPct / 100;
    const fillRatio = pourPct / 100;
    const scale = 16;
    const ox = 150;
    const oy = 175;
    const ax = legA * scale;
    const by = legB * scale;

    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-sky-300 uppercase">
                Liquid-Pour Pythagorean Proof
              </span>
              <h3 className="font-display text-lg font-bold text-white">
                <MathTex tex={`${legA}^2 + ${legB}^2 = ${a2} + ${b2} = ${c2} \\implies c = ${c.toFixed(2)}`} />
              </h3>
            </div>
          </div>

          <svg viewBox="0 0 380 280" className="my-2 w-full">
            {/* a² square below horizontal leg */}
            <rect x={ox} y={oy} width={ax} height={ax} fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeWidth="2" />
            <rect
              x={ox}
              y={oy + ax * (1 - drainRatio)}
              width={ax}
              height={ax * drainRatio}
              fill="rgba(56,189,248,0.65)"
            />
            <text x={ox + ax / 2} y={oy + ax / 2 + 4} textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700">
              a²={a2}
            </text>

            {/* b² square left of vertical leg */}
            <rect x={ox - by} y={oy - by} width={by} height={by} fill="rgba(245,183,73,0.12)" stroke="#F5B749" strokeWidth="2" />
            <rect
              x={ox - by}
              y={oy - by + by * (1 - drainRatio)}
              width={by}
              height={by * drainRatio}
              fill="rgba(245,183,73,0.65)"
            />
            <text x={ox - by / 2} y={oy - by / 2 + 4} textAnchor="middle" fill="#FEF3C7" fontSize="11" fontWeight="700">
              b²={b2}
            </text>

            {/* c² tilted square on hypotenuse */}
            {(() => {
              const p1x = ox;
              const p1y = oy - by;
              const p2x = ox + ax;
              const p2y = oy;
              // outward normal vector (by, -ax)
              const p3x = p2x + by;
              const p3y = p2y - ax;
              const p4x = p1x + by;
              const p4y = p1y - ax;
              const f = fillRatio;
              // Liquid polygon filling from base p1-p2 up to f
              const fp4x = p1x + by * f;
              const fp4y = p1y - ax * f;
              const fp3x = p2x + by * f;
              const fp3y = p2y - ax * f;
              return (
                <>
                  <polygon
                    points={`${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y} ${p4x},${p4y}`}
                    fill="rgba(45,212,191,0.12)"
                    stroke="#2DD4BF"
                    strokeWidth="2"
                  />
                  {f > 0 && (
                    <polygon
                      points={`${p1x},${p1y} ${p2x},${p2y} ${fp3x},${fp3y} ${fp4x},${fp4y}`}
                      fill="rgba(45,212,191,0.62)"
                    />
                  )}
                  <text
                    x={(p1x + p3x) / 2}
                    y={(p1y + p3y) / 2 + 4}
                    textAnchor="middle"
                    fill="#CCFBF1"
                    fontSize="12"
                    fontWeight="700"
                  >
                    c²={c2}
                  </text>
                </>
              );
            })()}

            {/* Right Triangle */}
            <polygon
              points={`${ox},${oy} ${ox + ax},${oy} ${ox},${oy - by}`}
              fill="rgba(255,255,255,0.08)"
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <rect x={ox} y={oy - 10} width="10" height="10" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-sky-200">
                <span>Leg a</span>
                <span className="font-mono">{legA}</span>
              </div>
              <input type="range" min={1} max={6} step={1} value={legA} onChange={(e) => setLegA(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-amber-200">
                <span>Leg b</span>
                <span className="font-mono">{legB}</span>
              </div>
              <input type="range" min={1} max={6} step={1} value={legB} onChange={(e) => setLegB(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-teal-200">
                <span>Pour Water Proof (a² + b² → c²)</span>
                <span className="font-mono">{pourPct}%</span>
              </div>
              <input type="range" min={0} max={100} step={5} value={pourPct} onChange={(e) => setPourPct(Number(e.target.value))} className="w-full" />
            </label>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  if (variant === 'transformations') {
    const basePts: [number, number][] = [
      [1, 1],
      [3, 1],
      [1, 3],
    ];
    const rad = (rotDeg * Math.PI) / 180;
    const xform = ([x, y]: [number, number]): [number, number] => {
      let sx = x * scaleK;
      let sy = y * scaleK;
      if (reflectX) sy = -sy;
      const rx = sx * Math.cos(rad) - sy * Math.sin(rad);
      const ry = sx * Math.sin(rad) + sy * Math.cos(rad);
      return [rx + tx, ry + ty];
    };
    const toSvg = ([x, y]: [number, number]) => `${180 + x * 24},${140 - y * 24}`;

    return (
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-sky-300 uppercase">
              Coordinate Transformation Studio
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              {scaleK === 1 ? 'Congruent Isometry (k = 1)' : `Similar Dilation (Scale k = ${scaleK})`}
            </h3>
          </div>

          <svg viewBox="0 0 360 280" className="my-2 w-full rounded-xl border border-slate-800 bg-slate-950/75">
            {Array.from({ length: 13 }, (_, i) => {
              const g = i - 6;
              return (
                <g key={g}>
                  <line x1={180 + g * 24} y1={0} x2={180 + g * 24} y2={280} stroke="rgba(148,163,184,0.1)" />
                  <line x1={0} y1={140 - g * 24} x2={360} y2={140 - g * 24} stroke="rgba(148,163,184,0.1)" />
                </g>
              );
            })}
            <line x1="0" y1="140" x2="360" y2="140" stroke="#64748B" strokeWidth="1.8" />
            <line x1="180" y1="0" x2="180" y2="280" stroke="#64748B" strokeWidth="1.8" />

            {/* Ghost Original */}
            <polygon
              points={basePts.map(toSvg).join(' ')}
              fill="rgba(148,163,184,0.15)"
              stroke="#94A3B8"
              strokeDasharray="4 4"
              strokeWidth="2"
            />
            {/* Transformed Polygon */}
            <polygon
              points={basePts.map(xform).map(toSvg).join(' ')}
              fill="rgba(56,189,248,0.3)"
              stroke="#38BDF8"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <div className="space-y-4">
          <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Translate X (Δx)</span>
                <span className="font-mono text-sky-300">{tx}</span>
              </div>
              <input type="range" min={-4} max={4} step={1} value={tx} onChange={(e) => setTx(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Translate Y (Δy)</span>
                <span className="font-mono text-sky-300">{ty}</span>
              </div>
              <input type="range" min={-4} max={4} step={1} value={ty} onChange={(e) => setTy(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Rotate CCW (°)</span>
                <span className="font-mono text-amber-300">{rotDeg}°</span>
              </div>
              <input type="range" min={0} max={270} step={90} value={rotDeg} onChange={(e) => setRotDeg(Number(e.target.value))} className="w-full" />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between font-semibold text-slate-200">
                <span>Dilation Scale (k)</span>
                <span className="font-mono text-teal-300">×{scaleK}</span>
              </div>
              <input type="range" min={0.5} max={2} step={0.5} value={scaleK} onChange={(e) => setScaleK(Number(e.target.value))} className="w-full" />
            </label>
            <button
              onClick={() => { soundEngine.playClick(); setReflectX((v) => !v); }}
              className={`w-full rounded-xl border py-2 font-bold ${
                reflectX ? 'border-pink-400 bg-pink-500/20 text-pink-200' : 'border-slate-700 bg-slate-900 text-slate-300'
              }`}
            >
              {reflectX ? 'Reflect X-Axis: ON (x, -y)' : 'Reflect Across X-Axis'}
            </button>
          </div>
          <QuestSidebar concept={concept} completedQuests={completedQuests} />
        </div>
      </div>
    );
  }

  // right-trig
  const rad = (trigAngle * Math.PI) / 180;
  const sinV = Math.sin(rad);
  const cosV = Math.cos(rad);
  const tanV = Math.tan(rad);
  const cliffH = groundDist * tanV;
  const hyp = groundDist / cosV;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex flex-col justify-between rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-indigo-300 uppercase">
              Horizon Clinometer Survey Lab
            </span>
            <h3 className="font-display text-lg font-bold text-white">
              Cliff Height = {cliffH.toFixed(1)} m (at {trigAngle}°)
            </h3>
          </div>
        </div>

        <svg viewBox="0 0 380 220" className="my-3 w-full rounded-xl border border-slate-800 bg-slate-950/70">
          <line x1="40" y1="185" x2="340" y2="185" stroke="#475569" strokeWidth="2.5" />
          {(() => {
            const basePx = 220;
            const hPx = Math.min(145, Math.max(20, Math.tan(rad) * basePx * 0.55));
            const topY = 185 - hPx;
            return (
              <>
                <polygon
                  points={`60,185 ${60 + basePx},185 ${60 + basePx},${topY}`}
                  fill="rgba(129,140,248,0.18)"
                  stroke="#818CF8"
                  strokeWidth="2.5"
                />
                <text x={60 + basePx / 2} y="203" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="700">
                  Adj = {groundDist} m
                </text>
                <text x={68 + basePx} y={(185 + topY) / 2} fill="#F5B749" fontSize="11" fontWeight="700">
                  Opp = {cliffH.toFixed(1)} m
                </text>
                <text x={60 + basePx * 0.45} y={(185 + topY) / 2 - 8} fill="#CBD5E1" fontSize="10">
                  Hyp = {hyp.toFixed(1)} m
                </text>
                <text x="92" y="177" fill="#F5B749" fontSize="11" fontWeight="700">
                  θ = {trigAngle}°
                </text>
              </>
            );
          })()}
        </svg>

        <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-2.5">
            <div className="text-slate-400">sin({trigAngle}°)</div>
            <div className="text-base font-bold text-amber-300">{sinV.toFixed(2)}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-2.5">
            <div className="text-slate-400">cos({trigAngle}°)</div>
            <div className="text-base font-bold text-sky-300">{cosV.toFixed(2)}</div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-2.5">
            <div className="text-slate-400">tan({trigAngle}°)</div>
            <div className="text-base font-bold text-indigo-300">{tanV.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-panel space-y-3 rounded-2xl p-4 text-xs">
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Elevation Angle (θ)</span>
              <span className="font-mono text-amber-300">{trigAngle}°</span>
            </div>
            <input type="range" min={10} max={75} step={5} value={trigAngle} onChange={(e) => setTrigAngle(Number(e.target.value))} className="w-full" />
          </label>
          <label className="block space-y-1">
            <div className="flex justify-between font-semibold text-slate-200">
              <span>Ground Distance (Adjacent)</span>
              <span className="font-mono text-sky-300">{groundDist} m</span>
            </div>
            <input type="range" min={30} max={150} step={10} value={groundDist} onChange={(e) => setGroundDist(Number(e.target.value))} className="w-full" />
          </label>
        </div>
        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
