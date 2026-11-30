import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';
import {
  INTEGRAL_BOUNDS,
  INTEGRAL_CURVES,
  IntegralCurveId,
  RiemannMethod,
  computeDiskRiemannVolume,
  computeRiemannSum,
  computeSweptVolume,
} from '../../math/integrals';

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
  const [curveId, setCurveId] = useState<IntegralCurveId>('quad');
  const [x0, setX0] = useState(1.0);
  const [dx, setDx] = useState(1.2);

  // Integrals state
  const [rects, setRects] = useState(8);
  const [method, setMethod] = useState<RiemannMethod>('mid');
  const [show3DRev, setShow3DRev] = useState(false);
  const [revAngle, setRevAngle] = useState(360);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const threeMountRef = useRef<HTMLDivElement | null>(null);

  const curve = INTEGRAL_CURVES[curveId];
  const secantSlope = (curve.f(x0 + dx) - curve.f(x0)) / dx;
  const tangentSlope = curve.df(x0);

  const riemannApprox = useMemo(
    () => computeRiemannSum(curveId, rects, method, INTEGRAL_BOUNDS),
    [curveId, rects, method]
  );

  const sweptVol = useMemo(
    () => computeSweptVolume(curveId, revAngle),
    [curveId, revAngle]
  );

  const diskApprox = useMemo(
    () => computeDiskRiemannVolume(curveId, rects, method, revAngle, INTEGRAL_BOUNDS),
    [curveId, rects, method, revAngle]
  );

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
  }, [
    variant,
    limitMode,
    zoom,
    delta,
    dx,
    tangentSlope,
    rects,
    show3DRev,
    revAngle,
    onCompleteQuest,
  ]);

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
        ctx.fillStyle = '#070B14';
        ctx.strokeStyle = '#F472B6';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(toX(2), toY(4), 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(toX(cx - spanX), toY(2));
        ctx.lineTo(toX(2), toY(2));
        ctx.stroke();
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

      ctx.strokeStyle = 'rgba(148,163,184,0.22)';
      ctx.beginPath();
      ctx.moveTo(0, topY(0));
      ctx.lineTo(W, topY(0));
      ctx.moveTo(toX(0), 10);
      ctx.lineTo(toX(0), 205);
      ctx.stroke();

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

      ctx.strokeStyle = 'rgba(245, 183, 73, 0.55)';
      ctx.setLineDash([6, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(toX(x0 - 2), topY(curve.f(x0) - 2 * tangentSlope));
      ctx.lineTo(toX(x0 + 2), topY(curve.f(x0) + 2 * tangentSlope));
      ctx.stroke();
      ctx.setLineDash([]);

      const x1 = x0 + dx;
      ctx.strokeStyle = '#F472B6';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(toX(x0 - 1.2), topY(curve.f(x0) - 1.2 * secantSlope));
      ctx.lineTo(toX(x1 + 1.2), topY(curve.f(x1) + 1.2 * secantSlope));
      ctx.stroke();

      ctx.fillStyle = '#F5B749';
      ctx.beginPath();
      ctx.arc(toX(x0), topY(curve.f(x0)), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F472B6';
      ctx.beginPath();
      ctx.arc(toX(x1), topY(curve.f(x1)), 5, 0, Math.PI * 2);
      ctx.fill();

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

    // Integrals 2D Riemann mode over [0, 2]
    const toX = (x: number) => ((x + 0.4) / 2.8) * W;
    const toY = (y: number) => 255 - y * 40;

    ctx.strokeStyle = 'rgba(148,163,184,0.25)';
    ctx.beginPath();
    ctx.moveTo(0, toY(0));
    ctx.lineTo(W, toY(0));
    ctx.moveTo(toX(0), 20);
    ctx.lineTo(toX(0), 335);
    ctx.stroke();

    const w = (INTEGRAL_BOUNDS.b - INTEGRAL_BOUNDS.a) / rects;
    for (let i = 0; i < rects; i++) {
      const xL = INTEGRAL_BOUNDS.a + i * w;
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
  }, [
    variant,
    limitMode,
    zoom,
    delta,
    curveId,
    curve,
    x0,
    dx,
    secantSlope,
    tangentSlope,
    rects,
    method,
    show3DRev,
  ]);

  // 3D Solid of Revolution WebGL (aligned horizontally around the X-axis over [0, 2])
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
      camera.position.set(1.2, 2.8, 5.4);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      const gl = renderer.getContext();
      if (!gl) {
        renderer.dispose();
        setWebglUnavailable(true);
        return undefined;
      }
      setWebglUnavailable(false);

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.target.set(1.0, 0, 0);

      scene.add(new THREE.AmbientLight(0xe2e8f0, 0.95));
      const dl = new THREE.DirectionalLight(0xf472b6, 1.35);
      dl.position.set(5, 8, 6);
      scene.add(dl);
      const fill = new THREE.DirectionalLight(0x38bdf8, 0.7);
      fill.position.set(-4, -4, -3);
      scene.add(fill);

      const grid = new THREE.GridHelper(10, 10, 0x334155, 0x1e293b);
      grid.position.y = -2.8;
      scene.add(grid);

      // Horizontal X-axis rod from x = -0.3 to 2.5
      const axisGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-0.3, 0, 0),
        new THREE.Vector3(2.5, 0, 0),
      ]);
      const axisMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
      scene.add(new THREE.Line(axisGeo, axisMat));

      const dynamicGroup = new THREE.Group();
      scene.add(dynamicGroup);

      let lastSig = '';
      const cleanup: { geos: THREE.BufferGeometry[]; mats: THREE.Material[] } = {
        geos: [],
        mats: [],
      };

      const clearDynamic = () => {
        while (dynamicGroup.children.length > 0) {
          dynamicGroup.remove(dynamicGroup.children[0]);
        }
        cleanup.geos.forEach((g) => g.dispose());
        cleanup.mats.forEach((m) => m.dispose());
        cleanup.geos = [];
        cleanup.mats = [];
      };

      const rebuild = () => {
        const { curveId: cid, revAngle: deg } = revParamsRef.current;
        const sig = `${cid}-${deg}`;
        if (sig === lastSig) return;
        lastSig = sig;
        clearDynamic();

        const c = INTEGRAL_CURVES[cid];
        const yScale = 0.65;
        const profilePts: THREE.Vector2[] = [];
        const curve3DPts: THREE.Vector3[] = [];

        const steps = 64;
        for (let i = 0; i <= steps; i++) {
          const x = INTEGRAL_BOUNDS.a + (i / steps) * (INTEGRAL_BOUNDS.b - INTEGRAL_BOUNDS.a);
          const yVal = c.f(x);
          const r = Math.abs(yVal) * yScale;
          profilePts.push(new THREE.Vector2(r, x));
          curve3DPts.push(new THREE.Vector3(x, yVal * yScale, 0));
        }

        // Generating 2D curve highlight
        const curveGeo = new THREE.BufferGeometry().setFromPoints(curve3DPts);
        const curveMat = new THREE.LineBasicMaterial({ color: 0xf5b749 });
        cleanup.geos.push(curveGeo);
        cleanup.mats.push(curveMat);
        dynamicGroup.add(new THREE.Line(curveGeo, curveMat));

        if (deg > 0) {
          const geo = new THREE.LatheGeometry(profilePts, 48, 0, (deg * Math.PI) / 180);
          const mat = new THREE.MeshStandardMaterial({
            color: 0xf472b6,
            emissive: 0xdb2777,
            emissiveIntensity: 0.25,
            roughness: 0.28,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.82,
          });
          cleanup.geos.push(geo);
          cleanup.mats.push(mat);
          const latheMesh = new THREE.Mesh(geo, mat);
          // Rotate +Y axis of LatheGeometry onto +X axis
          latheMesh.rotation.z = -Math.PI / 2;
          dynamicGroup.add(latheMesh);
        }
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
        clearDynamic();
        axisGeo.dispose();
        axisMat.dispose();
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      setWebglUnavailable(true);
      return undefined;
    }
  }, [variant, show3DRev]);

  // SVG Cross-Section Fallback when WebGL is unavailable in 3D Revolution mode
  const renderNonWebGLFallback = () => {
    const svgW = 520;
    const svgH = 260;
    const toSvgX = (x: number) => 60 + (x / 2) * 400;
    const toSvgY = (y: number) => 130 - y * 24;

    const topPts: string[] = [];
    const botPts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const x = (i / 60) * 2;
      const r = Math.abs(curve.f(x));
      topPts.push(`${toSvgX(x)},${toSvgY(r)}`);
      botPts.unshift(`${toSvgX(x)},${toSvgY(-r)}`);
    }

    return (
      <div
        data-testid="rev-webgl-fallback"
        className="flex w-full flex-col gap-3 rounded-xl border border-slate-800 bg-slate-950/90 p-4 text-left"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-amber-400/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">
            WebGL Unavailable — Accessible Axial Profile & Volume View
          </span>
          <span className="font-mono text-xs font-bold text-pink-200">
            Sweep: {revAngle}° · {sweptVol.symbolicText} ≈ {sweptVol.decimalText} cubic units
          </span>
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="h-auto w-full rounded-xl border border-slate-800 bg-[#060A13]"
          role="img"
          aria-label={`Axial cross section of ${curve.label} rotated ${revAngle} degrees around the x-axis from 0 to 2`}
        >
          <line x1="30" y1="130" x2="490" y2="130" stroke="#38BDF8" strokeWidth="2" />
          <line x1="60" y1="20" x2="60" y2="240" stroke="#64748B" strokeWidth="1.5" />
          {revAngle > 0 && (
            <polygon
              points={[...topPts, ...botPts].join(' ')}
              fill="rgba(244, 114, 182, 0.25)"
              stroke="#F472B6"
              strokeWidth="2"
            />
          )}
          <polyline
            points={Array.from({ length: 61 }, (_, i) => {
              const x = (i / 60) * 2;
              return `${toSvgX(x)},${toSvgY(curve.f(x))}`;
            }).join(' ')}
            fill="none"
            stroke="#F5B749"
            strokeWidth="3"
          />
          <text x="60" y="252" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">x = 0</text>
          <text x="445" y="252" fill="#94A3B8" fontSize="11" fontFamily="JetBrains Mono">x = 2</text>
          <text x="275" y="24" fill="#F5B749" fontSize="11" fontFamily="JetBrains Mono">
            Curve: {curve.label} on [0, 2] (axis: x-axis)
          </text>
        </svg>

        <div className="grid gap-2 text-xs text-slate-200 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
            <div className="text-slate-400">Curve & Bounds</div>
            <div className="mt-0.5 font-mono font-bold text-white">
              y = {curve.label}, x ∈ [0, 2]
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
            <div className="text-slate-400">Rotation & Sweep</div>
            <div className="mt-0.5 font-mono font-bold text-sky-300">
              x-axis · {revAngle}° ({(revAngle / 360 * 100).toFixed(0)}%)
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2.5">
            <div className="text-slate-400">Swept Volume</div>
            <div className="mt-0.5 font-mono font-bold text-pink-300">
              {sweptVol.symbolicText} ≈ {sweptVol.decimalText} cubic units
            </div>
          </div>
        </div>
      </div>
    );
  };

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
                    ? '3D Solid of Revolution (x-axis · [0, 2])'
                    : 'Riemann Sum Area Integrator ([0, 2])'}
            </span>
            <h3 className="font-display text-base font-bold text-white">
              {variant === 'limits'
                ? limitMode === 'hole'
                  ? 'Removable Hole at x = 2'
                  : 'Step Jump Discontinuity at x = 2'
                : `Curve: ${curve.label} on [0, 2]`}
            </h3>
          </div>

          <div
            data-testid="calculus-primary-readout"
            className="rounded-xl border border-pink-400/35 bg-pink-500/15 px-3 py-1 font-mono text-xs font-bold text-pink-200"
          >
            {variant === 'limits' &&
              (limitMode === 'hole'
                ? `L⁻=${(4 - delta).toFixed(2)} | L⁺=${(4 + delta).toFixed(2)}`
                : 'L⁻=2.00 ≠ L⁺=4.50')}
            {variant === 'derivatives' &&
              `Secant=${secantSlope.toFixed(2)} · Tangent=${tangentSlope.toFixed(2)}`}
            {variant === 'integrals' && !show3DRev &&
              `Approx=${riemannApprox.toFixed(3)} · Exact=${curve.exactSignedAreaText} sq units`}
            {variant === 'integrals' && show3DRev &&
              `Volume=${sweptVol.symbolicText} (${sweptVol.decimalText} cubic units) · Sweep ${revAngle}°`}
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center bg-[#060A13]/80 p-2">
          {variant === 'integrals' && show3DRev ? (
            webglUnavailable ? (
              renderNonWebGLFallback()
            ) : (
              <div ref={threeMountRef} className="h-[330px] w-full" />
            )
          ) : (
            <canvas ref={canvasRef} className="h-auto w-full max-w-[640px]" />
          )}
        </div>

        <div className="space-y-2 border-t border-slate-800/80 bg-slate-950/60 px-4 py-3 text-xs text-slate-300">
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
            <MathTex
              tex={`f'(${x0.toFixed(1)}) = ${tangentSlope.toFixed(2)} \\qquad (\\Delta x = ${dx.toFixed(2)})`}
            />
          )}
          {variant === 'integrals' && !show3DRev && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <MathTex
                tex={`\\int_0^2 (${curve.integrandExpr})\\,dx = ${curve.exactSignedAreaTex} \\approx ${curve.exactSignedArea.toFixed(3)}`}
              />
              <span className="font-mono text-[11px] text-slate-400">
                {method.toUpperCase()} ({rects} rects): {riemannApprox.toFixed(3)} square units
              </span>
            </div>
          )}
          {variant === 'integrals' && show3DRev && (
            <div className="space-y-2" data-testid="rev-volume-readout">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <MathTex
                  tex={`V(${revAngle}^\\circ) = \\frac{${revAngle}}{360}\\cdot\\pi\\int_0^2 [${curve.integrandExpr}]^2\\,dx = ${sweptVol.symbolicTex} \\approx ${sweptVol.decimalText}`}
                />
                <span className="font-mono text-[11px] font-semibold text-pink-200">
                  {sweptVol.symbolicText} ≈ {sweptVol.decimalText} cubic units (n={rects} disk approx: {diskApprox.toFixed(3)} cubic units)
                </span>
              </div>
              <div
                data-testid="signed-vs-volume-note"
                className="rounded-xl border border-slate-800 bg-slate-900/80 p-2.5 text-[11px] leading-relaxed text-slate-300"
              >
                <strong className="text-amber-300">Signed Net Area vs. Nonnegative Volume:</strong>{' '}
                2D signed net area over [0, 2] is{' '}
                <strong className="font-mono text-sky-300">
                  {curve.exactSignedAreaText} square units
                </strong>{' '}
                (regions below the x-axis subtract, so <span className="font-mono">x³ - 3x</span> has negative net area{' '}
                <span className="font-mono">-2</span>). Revolving around the x-axis squares the radius{' '}
                <span className="font-mono">[f(x)]² ≥ 0</span>, so swept 3D volume is always{' '}
                <strong className="text-pink-200">nonnegative ({sweptVol.decimalText} cubic units)</strong>.
              </div>
            </div>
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
                  type="button"
                  aria-pressed={limitMode === 'hole'}
                  onClick={() => {
                    soundEngine.playClick();
                    setLimitMode('hole');
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    limitMode === 'hole'
                      ? 'border-sky-400 bg-sky-500/20 text-white'
                      : 'border-slate-800 bg-slate-900 text-slate-300'
                  }`}
                >
                  Removable Hole
                </button>
                <button
                  type="button"
                  aria-pressed={limitMode === 'jump'}
                  onClick={() => {
                    soundEngine.playClick();
                    setLimitMode('jump');
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    limitMode === 'jump'
                      ? 'border-pink-400 bg-pink-500/20 text-white'
                      : 'border-slate-800 bg-slate-900 text-slate-300'
                  }`}
                >
                  Step Jump
                </button>
              </div>
              <label htmlFor="limit-zoom" className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Microscope Zoom</span>
                  <span className="font-mono text-sky-300">{zoom}×</span>
                </div>
                <input
                  id="limit-zoom"
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={zoom}
                  onChange={(e) => setZoom(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label htmlFor="limit-delta" className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Probe Offset (δ from 2)</span>
                  <span className="font-mono text-amber-300">{delta.toFixed(2)}</span>
                </div>
                <input
                  id="limit-delta"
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
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Select Curve
              </div>
              <div className="grid grid-cols-3 gap-2" role="group" aria-label="Select Curve">
                {(['quad', 'cubic', 'sine'] as IntegralCurveId[]).map((cid) => (
                  <button
                    key={cid}
                    type="button"
                    aria-pressed={curveId === cid}
                    onClick={() => {
                      soundEngine.playClick();
                      setCurveId(cid);
                    }}
                    className={`rounded-xl border px-2 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                      curveId === cid
                        ? 'border-sky-400 bg-sky-500/20 text-white'
                        : 'border-slate-800 bg-slate-900 text-slate-300'
                    }`}
                  >
                    {INTEGRAL_CURVES[cid].label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {variant === 'derivatives' && (
            <>
              <label htmlFor="deriv-x0" className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Anchor Point (x₀)</span>
                  <span className="font-mono text-amber-300">{x0.toFixed(2)}</span>
                </div>
                <input
                  id="deriv-x0"
                  type="range"
                  min={-2}
                  max={2}
                  step={0.1}
                  value={x0}
                  onChange={(e) => setX0(Number(e.target.value))}
                  className="w-full"
                />
              </label>
              <label htmlFor="deriv-dx" className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Secant Step (Δx → 0)</span>
                  <span className="font-mono text-pink-300">{dx.toFixed(2)}</span>
                </div>
                <input
                  id="deriv-dx"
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
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Riemann Sample Method
                </div>
                <div className="grid grid-cols-3 gap-2" role="group" aria-label="Riemann Sample Method">
                  {(['left', 'mid', 'right'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={method === m}
                      onClick={() => {
                        soundEngine.playClick();
                        setMethod(m);
                      }}
                      className={`rounded-xl border px-2 py-1.5 text-xs font-bold capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                        method === m
                          ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                          : 'border-slate-800 bg-slate-900 text-slate-400'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <label htmlFor="riemann-rects" className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Riemann Rectangles (n)</span>
                  <span className="font-mono text-pink-300">{rects}</span>
                </div>
                <input
                  id="riemann-rects"
                  type="range"
                  min={2}
                  max={64}
                  step={2}
                  value={rects}
                  aria-valuetext={`${rects} rectangles`}
                  onChange={(e) => setRects(Number(e.target.value))}
                  className="w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                />
              </label>

              <button
                type="button"
                aria-pressed={show3DRev}
                onClick={() => {
                  soundEngine.playClick();
                  setShow3DRev((v) => !v);
                }}
                className={`w-full rounded-xl border px-3 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  show3DRev
                    ? 'border-pink-400 bg-pink-500/25 text-white'
                    : 'border-slate-700 bg-slate-900 text-slate-200 hover:border-pink-400/50'
                }`}
              >
                {show3DRev ? '← Back to 2D Riemann Bars' : '3D Solid of Revolution Mode →'}
              </button>

              {show3DRev && (
                <div className="space-y-3 rounded-xl border border-pink-400/25 bg-pink-500/5 p-3">
                  <label htmlFor="rev-sweep-angle" className="block space-y-1 text-xs">
                    <div className="flex justify-between font-semibold text-slate-200">
                      <span>Revolution Sweep Angle</span>
                      <span className="font-mono text-pink-300">{revAngle}°</span>
                    </div>
                    <input
                      id="rev-sweep-angle"
                      type="range"
                      min={0}
                      max={360}
                      step={15}
                      value={revAngle}
                      aria-valuetext={`${revAngle} degrees`}
                      onChange={(e) => setRevAngle(Number(e.target.value))}
                      className="w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    />
                  </label>
                  <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Sweep angle presets">
                    {[0, 180, 360].map((degPreset) => (
                      <button
                        key={degPreset}
                        type="button"
                        aria-pressed={revAngle === degPreset}
                        onClick={() => {
                          soundEngine.playClick();
                          setRevAngle(degPreset);
                        }}
                        className={`rounded-lg border py-1.5 font-mono text-[11px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                          revAngle === degPreset
                            ? 'border-pink-400 bg-pink-500/25 text-white'
                            : 'border-slate-700 bg-slate-900 text-slate-300'
                        }`}
                      >
                        {degPreset}°
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
