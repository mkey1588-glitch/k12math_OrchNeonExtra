import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

type CurveId = 'quad' | 'cubic' | 'sine';

const CURVES: Record<
  CurveId,
  {
    label: string;
    tex: string;
    f: (x: number) => number;
    df: (x: number) => number;
    exact02: number;
  }
> = {
  quad: {
    label: 'x²',
    tex: 'f(x)=x^2',
    f: (x) => x * x,
    df: (x) => 2 * x,
    exact02: 8 / 3,
  },
  cubic: {
    label: 'x³ - 3x',
    tex: 'f(x)=x^3-3x',
    f: (x) => x * x * x - 3 * x,
    df: (x) => 3 * x * x - 3,
    exact02: 4 - 6, // -2
  },
  sine: {
    label: '2 + sin(x)',
    tex: 'f(x)=2+\\sin(x)',
    f: (x) => 2 + Math.sin(x),
    df: (x) => Math.cos(x),
    exact02: 4 - Math.cos(2) + Math.cos(0), // 5 - cos(2)
  },
};

export const CalculusLab3D: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  // Limits state
  const [limitMode, setLimitMode] = useState<'hole' | 'jump'>('hole');
  const [zoom, setZoom] = useState(5);
  const [delta, setDelta] = useState(0.5);

  // Derivatives state
  const [curveId, setCurveId] = useState<CurveId>('quad');
  const [x0, setX0] = useState(1.0);
  const [dx, setDx] = useState(1.2);

  // Integrals state
  const [rects, setRects] = useState(8);
  const [method, setMethod] = useState<'left' | 'mid' | 'right'>('mid');
  const [show3DRev, setShow3DRev] = useState(false);
  const [revAngle, setRevAngle] = useState(300);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const threeMountRef = useRef<HTMLDivElement | null>(null);

  const curve = CURVES[curveId];
  const secantSlope = (curve.f(x0 + dx) - curve.f(x0)) / dx;
  const tangentSlope = curve.df(x0);

  const riemannApprox = useMemo(() => {
    const a = 0;
    const b = 2;
    const w = (b - a) / rects;
    let sum = 0;
    for (let i = 0; i < rects; i++) {
      const sampleX =
        method === 'left' ? a + i * w : method === 'right' ? a + (i + 1) * w : a + (i + 0.5) * w;
      sum += curve.f(sampleX) * w;
    }
    return sum;
  }, [rects, method, curve]);

  // Quests
  useEffect(() => {
    if (variant === 'limits') {
      if (limitMode === 'hole' && zoom >= 20 && delta <= 0.1) onCompleteQuest('g12-lim-q1');
      if (limitMode === 'jump') onCompleteQuest('g12-lim-q2');
    } else if (variant === 'derivatives') {
      if (dx <= 0.05) onCompleteQuest('g12-deriv-q1');
      if (Math.abs(tangentSlope) <= 0.15) onCompleteQuest('g12-deriv-q2');
    } else if (variant === 'integrals') {
      if (rects >= 40) onCompleteQuest('g12-int-q1');
      if (show3DRev && revAngle >= 270) onCompleteQuest('g12-int-q2');
    }
  }, [variant, limitMode, zoom, delta, dx, tangentSlope, rects, show3DRev, revAngle, onCompleteQuest]);

  // 2D High-DPI Calculus Canvas (Limits, Derivatives, 2D Riemann Integrals)
  useEffect(() => {
    if (variant === 'integrals' && show3DRev) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 640;
    const H = 350;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    if (variant === 'limits') {
      const cx = 2;
      const cy = limitMode === 'hole' ? 4 : 3;
      const spanX = 8 / (1 + zoom * 0.18);
      const spanY = 6 / (1 + zoom * 0.18);
      const toX = (x: number) => ((x - (cx - spanX)) / (2 * spanX)) * W;
      const toY = (y: number) => H - ((y - (cy - spanY)) / (2 * spanY)) * H;

      // Grid
      ctx.strokeStyle = 'rgba(148,163,184,0.12)';
      ctx.lineWidth = 1;
      for (let gx = Math.floor(cx - spanX); gx <= Math.ceil(cx + spanX); gx++) {
        ctx.beginPath();
        ctx.moveTo(toX(gx), 0);
        ctx.lineTo(toX(gx), H);
        ctx.stroke();
      }
      for (let gy = Math.floor(cy - spanY); gy <= Math.ceil(cy + spanY); gy++) {
        ctx.beginPath();
        ctx.moveTo(0, toY(gy));
        ctx.lineTo(W, toY(gy));
        ctx.stroke();
      }

      // Curve
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      if (limitMode === 'hole') {
        ctx.beginPath();
        for (let i = 0; i <= 200; i++) {
          const x = cx - spanX + (i / 200) * 2 * spanX;
          const y = x + 2;
          if (i === 0) ctx.moveTo(toX(x), toY(y));
          else ctx.lineTo(toX(x), toY(y));
        }
        ctx.stroke();
        // Open hole at (2, 4)
        ctx.fillStyle = '#070B14';
        ctx.strokeStyle = '#F472B6';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(toX(2), toY(4), 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        // Left piece y = 2
        ctx.beginPath();
        ctx.moveTo(toX(cx - spanX), toY(2));
        ctx.lineTo(toX(2), toY(2));
        ctx.stroke();
        // Right piece y = 4.5
        ctx.beginPath();
        ctx.moveTo(toX(2), toY(4.5));
        ctx.lineTo(toX(cx + spanX), toY(4.5));
        ctx.stroke();

        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(toX(2), toY(2), 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#070B14';
        ctx.strokeStyle = '#F472B6';
        ctx.beginPath();
        ctx.arc(toX(2), toY(4.5), 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Left & right approaching probes
      const lx = 2 - delta;
      const rx = 2 + delta;
      const ly = limitMode === 'hole' ? lx + 2 : 2;
      const ry = limitMode === 'hole' ? rx + 2 : 4.5;

      ctx.fillStyle = '#2DD4BF';
      ctx.beginPath();
      ctx.arc(toX(lx), toY(ly), 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F5B749';
      ctx.beginPath();
      ctx.arc(toX(rx), toY(ry), 6, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    if (variant === 'derivatives') {
      const toX = (x: number) => ((x + 3) / 6) * W;
      const topY = (y: number) => 170 - y * 24;
      const botY = (y: number) => 285 - y * 10;

      // Top panel axes
      ctx.strokeStyle = 'rgba(148,163,184,0.22)';
      ctx.beginPath();
      ctx.moveTo(0, topY(0));
      ctx.lineTo(W, topY(0));
      ctx.moveTo(toX(0), 10);
      ctx.lineTo(toX(0), 205);
      ctx.stroke();

      // Main curve f(x)
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const x = -3 + (i / 200) * 6;
        const y = curve.f(x);
        if (i === 0) ctx.moveTo(toX(x), topY(y));
        else ctx.lineTo(toX(x), topY(y));
      }
      ctx.stroke();

      // Tangent line (gold)
      ctx.strokeStyle = 'rgba(245, 183, 73, 0.55)';
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(toX(x0 - 2), topY(curve.f(x0) - 2 * tangentSlope));
      ctx.lineTo(toX(x0 + 2), topY(curve.f(x0) + 2 * tangentSlope));
      ctx.stroke();
      ctx.setLineDash([]);

      // Secant line (pink)
      const x1 = x0 + dx;
      ctx.strokeStyle = '#F472B6';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(toX(x0 - 1.2), topY(curve.f(x0) - 1.2 * secantSlope));
      ctx.lineTo(toX(x1 + 1.2), topY(curve.f(x1) + 1.2 * secantSlope));
      ctx.stroke();

      // Points
      ctx.fillStyle = '#F5B749';
      ctx.beginPath();
      ctx.arc(toX(x0), topY(curve.f(x0)), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(toX(x1), topY(curve.f(x1)), 5, 0, Math.PI * 2);
      ctx.fill();

      // Divider & f'(x) panel below
      ctx.strokeStyle = 'rgba(148,163,184,0.25)';
      ctx.beginPath();
      ctx.moveTo(0, 215);
      ctx.lineTo(W, 215);
      ctx.moveTo(0, botY(0));
      ctx.lineTo(W, botY(0));
      ctx.stroke();

      ctx.strokeStyle = '#2DD4BF';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const x = -3 + (i / 200) * 6;
        const y = curve.df(x);
        if (i === 0) ctx.moveTo(toX(x), botY(y));
        else ctx.lineTo(toX(x), botY(y));
      }
      ctx.stroke();

      ctx.fillStyle = '#2DD4BF';
      ctx.beginPath();
      ctx.arc(toX(x0), botY(tangentSlope), 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText("f'(x) Derivative Slope Curve", 14, 232);
      return;
    }

    // Integrals 2D Riemann mode
    const toX = (x: number) => ((x + 0.4) / 2.8) * W;
    const toY = (y: number) => 295 - y * 44;

    ctx.strokeStyle = 'rgba(148,163,184,0.25)';
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(W, toY(0));
    ctx.moveTo(toX(0), 20);
    ctx.lineTo(toX(0), 330);
    ctx.stroke();

    const w = 2 / rects;
    for (let i = 0; i < rects; i++) {
      const xL = i * w;
      const sampleX = method === 'left' ? xL : method === 'right' ? xL + w : xL + w / 2;
      const val = curve.f(sampleX);
      const rx = toX(xL);
      const rw = toX(xL + w) - rx;
      const ryTop = toY(Math.max(0, val));
      const ryBot = toY(Math.min(0, val));

      ctx.fillStyle = val >= 0 ? 'rgba(244, 114, 182, 0.35)' : 'rgba(56, 189, 248, 0.35)';
      ctx.strokeStyle = val >= 0 ? '#F472B6' : '#38BDF8';
      ctx.lineWidth = rects > 30 ? 0.6 : 1.3;
      ctx.fillRect(rx, ryTop, rw, ryBot - ryTop);
      ctx.strokeRect(rx, ryTop, rw, ryBot - ryTop);
    }

    ctx.strokeStyle = '#F5B749';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const x = -0.2 + (i / 180) * 2.4;
      const y = curve.f(x);
      if (i === 0) ctx.moveTo(toX(x), toY(y));
      else ctx.lineTo(toX(x), toY(y));
    }
    ctx.stroke();
  }, [variant, limitMode, zoom, delta, curveId, curve, x0, dx, secantSlope, tangentSlope, rects, method, show3DRev]);

  // 3D Solid of Revolution WebGL (when active in integrals lab)
  const revParamsRef = useRef({ curveId, revAngle });
  revParamsRef.current = { curveId, revAngle };

  useEffect(() => {
    if (variant !== 'integrals' || !show3DRev) return;
    const container = threeMountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let rafId = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        45,
        Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
        0.1,
        100
      );
      camera.position.set(4.5, 3.2, 5.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.target.set(0, 1, 0);

      scene.add(new THREE.AmbientLight(0xe2e8f0, 0.95));
      const dl = new THREE.DirectionalLight(0xf472b6, 1.35);
      dl.position.set(6, 10, 6);
      scene.add(dl);
      scene.add(new THREE.GridHelper(10, 10, 0x334155, 0x1e293b));

      let latheMesh: THREE.Mesh | null = null;
      let lastSig = '';

      const rebuild = () => {
        const { curveId: cid, revAngle: deg } = revParamsRef.current;
        const sig = `${cid}-${deg}`;
        if (sig === lastSig) return;
        lastSig = sig;

        if (latheMesh) {
          scene.remove(latheMesh);
          latheMesh.geometry.dispose();
          (latheMesh.material as THREE.Material).dispose();
        }

        const c = CURVES[cid];
        const pts: THREE.Vector2[] = [];
        for (let i = 0; i <= 28; i++) {
          const x = (i / 28) * 2;
          const r = Math.max(0.05, Math.abs(c.f(x)) * 0.6);
          pts.push(new THREE.Vector2(r, x * 1.3));
        }
        const geo = new THREE.LatheGeometry(pts, 36, 0, (deg * Math.PI) / 180);
        const mat = new THREE.MeshStandardMaterial({
          color: 0xf472b6,
          emissive: 0xdb2777,
          emissiveIntensity: 0.25,
          roughness: 0.28,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85,
        });
        latheMesh = new THREE.Mesh(geo, mat);
        scene.add(latheMesh);
      };

      const observer = new ResizeObserver(() => {
        requestAnimationFrame(() => {
          if (!container || !renderer) return;
          const w = Math.max(container.clientWidth, 1);
          const h = Math.max(container.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
      });
      observer.observe(container);

      const animate = () => {
        rebuild();
        controls?.update();
        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        observer.disconnect();
        controls?.dispose();
        if (latheMesh) {
          latheMesh.geometry.dispose();
          (latheMesh.material as THREE.Material).dispose();
        }
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      return undefined;
    }
  }, [variant, show3DRev]);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel flex min-h-[395px] flex-col overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 px-4 py-3">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-pink-300 uppercase">
              {variant === 'limits'
                ? '50× Infinity Microscope'
                : variant === 'derivatives'
                  ? 'Tangent Speedometer & Secant Snap'
                  : show3DRev
                    ? '3D Solid of Revolution (Lathe)'
                    : 'Riemann Sum Area Integrator'}
            </span>
            <h3 className="font-display text-base font-bold text-white">
              {variant === 'limits'
                ? limitMode === 'hole'
                  ? 'Removable Hole at x = 2'
                  : 'Step Jump Discontinuity at x = 2'
                : `Curve: ${curve.label}`}
            </h3>
          </div>

          <div className="rounded-xl border border-pink-400/35 bg-pink-500/15 px-3 py-1 font-mono text-xs font-bold text-pink-200">
            {variant === 'limits' &&
              (limitMode === 'hole'
                ? `L⁻=${(4 - delta).toFixed(2)} | L⁺=${(4 + delta).toFixed(2)}`
                : 'L⁻=2.00 ≠ L⁺=4.50')}
            {variant === 'derivatives' &&
              `Secant=${secantSlope.toFixed(2)} · Tangent=${tangentSlope.toFixed(2)}`}
            {variant === 'integrals' &&
              `Approx=${riemannApprox.toFixed(3)} · Exact=${curve.exact02.toFixed(3)}`}
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-[#060A13]/80 p-2">
          {variant === 'integrals' && show3DRev ? (
            <div ref={threeMountRef} className="h-[330px] w-full" />
          ) : (
            <canvas ref={canvasRef} className="h-auto w-full max-w-[640px]" />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-slate-950/60 px-4 py-2.5 text-xs text-slate-300">
          {variant === 'limits' && (
            <MathTex
              tex={
                limitMode === 'hole'
                  ? '\\lim_{x\\to 2}\\frac{x^2-4}{x-2} = 4 \\quad (f(2)\\text{ undefined})'
                  : '\\lim_{x\\to 2^-}f(x)=2 \\neq \\lim_{x\\to 2^+}f(x)=4.5'
              }
            />
          )}
          {variant === 'derivatives' && (
            <MathTex tex={`f'(${x0.toFixed(1)}) = ${tangentSlope.toFixed(2)} \\qquad (\\Delta x = ${dx.toFixed(2)})`} />
          )}
          {variant === 'integrals' && (
            <MathTex tex={`\\int_0^2 (${curve.tex.replace('f(x)=', '')})\\,dx \\approx ${riemannApprox.toFixed(3)}`} />
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="glass-panel space-y-4 rounded-2xl p-4">
          {variant === 'limits' && (
            <>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setLimitMode('hole');
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                    limitMode === 'hole'
                      ? 'border-sky-400 bg-sky-500/20 text-white'
                      : 'border-slate-800 bg-slate-900 text-slate-300'
                  }`}
                >
                  Removable Hole
                </button>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setLimitMode('jump');
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                    limitMode === 'jump'
                      ? 'border-pink-400 bg-pink-500/20 text-white'
                      : 'border-slate-800 bg-slate-900 text-slate-300'
                  }`}
                >
                  Step Jump
                </button>
              </div>
              <label className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Microscope Zoom</span>
                  <span className="font-mono text-sky-300">{zoom}×</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Probe Offset (δ from 2)</span>
                  <span className="font-mono text-amber-300">{delta.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.02}
                  max={1.2}
                  step={0.02}
                  value={delta}
                  onChange={(e) => setDelta(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </>
          )}

          {variant !== 'limits' && (
            <div className="grid grid-cols-3 gap-2">
              {(['quad', 'cubic', 'sine'] as CurveId[]).map((cid) => (
                <button
                  key={cid}
                  onClick={() => {
                    soundEngine.playClick();
                    setCurveId(cid);
                  }}
                  className={`rounded-xl border px-2 py-2 text-xs font-bold ${
                    curveId === cid
                      ? 'border-sky-400 bg-sky-500/20 text-white'
                      : 'border-slate-800 bg-slate-900 text-slate-300'
                  }`}
                >
                  {CURVES[cid].label}
                </button>
              ))}
            </div>
          )}

          {variant === 'derivatives' && (
            <>
              <label className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Anchor Point (x₀)</span>
                  <span className="font-mono text-amber-300">{x0.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={2}
                  step={0.1}
                  value={x0}
                  onChange={(e) => setX0(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Secant Step (Δx → 0)</span>
                  <span className="font-mono text-pink-300">{dx.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.01}
                  max={1.8}
                  step={0.01}
                  value={dx}
                  onChange={(e) => setDx(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </>
          )}

          {variant === 'integrals' && (
            <>
              <div className="grid grid-cols-3 gap-2">
                {(['left', 'mid', 'right'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => {
                      soundEngine.playClick();
                      setMethod(m);
                    }}
                    className={`rounded-xl border px-2 py-1.5 text-xs font-bold capitalize ${
                      method === m
                        ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                        : 'border-slate-800 bg-slate-900 text-slate-400'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <label className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Riemann Rectangles (n)</span>
                  <span className="font-mono text-pink-300">{rects}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={64}
                  step={2}
                  value={rects}
                  onChange={(e) => setRects(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setShow3DRev((v) => !v);
                }}
                className={`w-full rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  show3DRev
                    ? 'border-pink-400 bg-pink-500/25 text-white'
                    : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-pink-400/50'
                }`}
              >
                {show3DRev ? '← Back to 2D Riemann Bars' : '3D Solid of Revolution Mode →'}
              </button>
              {show3DRev && (
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between font-semibold text-slate-200">
                    <span>Revolution Sweep Angle</span>
                    <span className="font-mono text-pink-300">{revAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={360}
                    step={15}
                    value={revAngle}
                    onChange={(e) => setRevAngle(Number(e.target.value))}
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
