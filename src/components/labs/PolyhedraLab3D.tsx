import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { LabComponentProps, QuestSidebar } from './LabShell';
import { MathTex } from '../common/MathTex';
import { soundEngine } from '../../audio/soundEngine';

type ShapeKind = 'cube' | 'tetra' | 'pyramid' | 'cylinder' | 'cone' | 'sphere';

const SHAPE_INFO: Record<
  ShapeKind,
  { name: string; v: number | string; e: number | string; f: number | string; desc: string }
> = {
  cube: { name: 'Cube', v: 8, e: 12, f: 6, desc: '6 congruent square faces meeting at 90°' },
  tetra: { name: 'Triangular Pyramid', v: 4, e: 6, f: 4, desc: '4 equilateral triangle faces (Tetrahedron)' },
  pyramid: { name: 'Square Pyramid', v: 5, e: 8, f: 5, desc: '1 square base + 4 triangle faces' },
  cylinder: { name: 'Cylinder', v: 0, e: 2, f: 3, desc: '2 flat circular bases + 1 curved lateral wall' },
  cone: { name: 'Cone', v: 1, e: 1, f: 2, desc: '1 circular base tapering to 1 apex' },
  sphere: { name: 'Sphere', v: 0, e: 0, f: 1, desc: 'Every point equidistant from center' },
};

export const PolyhedraLab3D: React.FC<LabComponentProps> = ({
  concept,
  variant,
  completedQuests,
  onCompleteQuest,
}) => {
  const isShapes = variant === 'shapes';
  const isVolume = variant === 'volume';
  const isCavalieri = variant === 'cavalieri';

  // Shapes state
  const [shape, setShape] = useState<ShapeKind>(isCavalieri ? 'cylinder' : 'cube');
  const [showEdges, setShowEdges] = useState(true);
  const [showVertices, setShowVertices] = useState(false);
  const [visitedShapes, setVisitedShapes] = useState<Record<string, boolean>>({ cube: true });

  // Volume box state
  const [len, setLen] = useState(4);
  const [wid, setWid] = useState(3);
  const [hei, setHei] = useState(2);

  // Cavalieri / Solid state
  const [radius, setRadius] = useState(2);
  const [solidH, setSolidH] = useState(4);
  const [shear, setShear] = useState(0);
  const [cavalieriVisited, setCavalieriVisited] = useState<{ cyl?: string; cone?: string }>({});

  const [webglFallback, setWebglFallback] = useState(false);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef({
    variant,
    shape,
    showEdges,
    showVertices,
    len,
    wid,
    hei,
    radius,
    solidH,
    shear,
  });
  stateRef.current = {
    variant,
    shape,
    showEdges,
    showVertices,
    len,
    wid,
    hei,
    radius,
    solidH,
    shear,
  };

  // Quests
  useEffect(() => {
    if (isShapes) {
      if (shape === 'cube' && showEdges && showVertices) onCompleteQuest('g1-shapes-q1');
      if (Object.keys(visitedShapes).length >= 3) onCompleteQuest('g1-shapes-q2');
    } else if (isVolume) {
      if (len * wid * hei === 24) onCompleteQuest('g5-vol-q1');
      if (len === 3 && wid === 3 && hei === 3) onCompleteQuest('g5-vol-q2');
    } else if (isCavalieri) {
      if (shear >= 0.45) onCompleteQuest('g10-solid-q1');
      if (cavalieriVisited.cyl && cavalieriVisited.cone && cavalieriVisited.cyl === cavalieriVisited.cone) {
        onCompleteQuest('g10-solid-q2');
      }
    }
  }, [
    isShapes,
    isVolume,
    isCavalieri,
    shape,
    showEdges,
    showVertices,
    visitedShapes,
    len,
    wid,
    hei,
    shear,
    cavalieriVisited,
    onCompleteQuest,
  ]);

  useEffect(() => {
    const container = mountRef.current;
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
      camera.position.set(5.6, 4.8, 7.6);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.target.set(0, 1.0, 0);

      scene.add(new THREE.AmbientLight(0xdbeafe, 0.95));
      const keyLight = new THREE.DirectionalLight(0xf5b749, 1.3);
      keyLight.position.set(7, 12, 9);
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
      fillLight.position.set(-7, 4, -8);
      scene.add(fillLight);

      scene.add(new THREE.GridHelper(12, 12, 0x334155, 0x1e293b));

      const group = new THREE.Group();
      scene.add(group);

      const handleResize = () => {
        requestAnimationFrame(() => {
          if (!container || !renderer) return;
          const w = Math.max(container.clientWidth, 1);
          const h = Math.max(container.clientHeight, 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        });
      };
      const observer = new ResizeObserver(handleResize);
      observer.observe(container);

      let lastSig = '';
      const cleanupMeshes: { geos: THREE.BufferGeometry[]; mats: THREE.Material[] } = {
        geos: [],
        mats: [],
      };

      const clearGroup = () => {
        while (group.children.length > 0) {
          group.remove(group.children[0]);
        }
        cleanupMeshes.geos.forEach((g) => g.dispose());
        cleanupMeshes.mats.forEach((m) => m.dispose());
        cleanupMeshes.geos = [];
        cleanupMeshes.mats = [];
      };

      const rebuild = () => {
        const s = stateRef.current;
        const sig = `${s.variant}-${s.shape}-${s.showEdges}-${s.showVertices}-${s.len}-${s.wid}-${s.hei}-${s.radius}-${s.solidH}-${s.shear.toFixed(2)}`;
        if (sig === lastSig) return;
        lastSig = sig;
        clearGroup();

        if (s.variant === 'volume') {
          const cubeGeo = new THREE.BoxGeometry(0.86, 0.86, 0.86);
          const frameGeo = new THREE.BoxGeometry(s.len + 0.1, s.hei + 0.1, s.wid + 0.1);
          const frameEdges = new THREE.EdgesGeometry(frameGeo);
          const frameMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6 });
          cleanupMeshes.geos.push(cubeGeo, frameGeo, frameEdges);
          cleanupMeshes.mats.push(frameMat);

          const layerColors = [0xf5b749, 0x2dd4bf, 0x38bdf8, 0x818cf8, 0xf472b6, 0xf27457];
          const layerMats = layerColors.map((c) => {
            const m = new THREE.MeshStandardMaterial({
              color: c,
              roughness: 0.3,
              transparent: true,
              opacity: 0.9,
            });
            cleanupMeshes.mats.push(m);
            return m;
          });

          for (let y = 0; y < s.hei; y++) {
            for (let x = 0; x < s.len; x++) {
              for (let z = 0; z < s.wid; z++) {
                const mesh = new THREE.Mesh(cubeGeo, layerMats[y % layerMats.length]);
                mesh.position.set(
                  x - (s.len - 1) / 2,
                  0.5 + y,
                  z - (s.wid - 1) / 2
                );
                group.add(mesh);
              }
            }
          }
          const frame = new THREE.LineSegments(frameEdges, frameMat);
          frame.position.set(0, s.hei / 2, 0);
          group.add(frame);
          return;
        }

        if (s.variant === 'cavalieri') {
          const slices = 18;
          const r = s.radius * 0.65;
          const h = s.solidH * 0.85;
          const sliceH = h / slices;
          const isCone = s.shape === 'cone';
          const isSphere = s.shape === 'sphere';

          const mat = new THREE.MeshStandardMaterial({
            color: isCone ? 0xf5b749 : isSphere ? 0xf472b6 : 0x818cf8,
            roughness: 0.28,
            metalness: 0.2,
            transparent: true,
            opacity: 0.88,
          });
          cleanupMeshes.mats.push(mat);

          for (let i = 0; i < slices; i++) {
            const t = (i + 0.5) / slices;
            let sr = r;
            if (isCone) sr = r * (1 - t);
            if (isSphere) sr = r * Math.sqrt(Math.max(0.02, 1 - Math.pow(2 * t - 1, 2)));
            const diskGeo = new THREE.CylinderGeometry(Math.max(0.05, sr), Math.max(0.05, sr), sliceH * 0.88, 28);
            cleanupMeshes.geos.push(diskGeo);
            const disk = new THREE.Mesh(diskGeo, mat);
            disk.position.set((t - 0.5) * s.shear * 3.2, (i + 0.5) * sliceH, 0);
            group.add(disk);
          }
          return;
        }

        // Shapes lab
        let geo: THREE.BufferGeometry;
        switch (s.shape) {
          case 'tetra':
            geo = new THREE.ConeGeometry(1.6, 2.5, 3);
            break;
          case 'pyramid':
            geo = new THREE.ConeGeometry(1.7, 2.4, 4);
            break;
          case 'cylinder':
            geo = new THREE.CylinderGeometry(1.3, 1.3, 2.5, 28);
            break;
          case 'cone':
            geo = new THREE.ConeGeometry(1.45, 2.6, 28);
            break;
          case 'sphere':
            geo = new THREE.SphereGeometry(1.5, 24, 18);
            break;
          default:
            geo = new THREE.BoxGeometry(2.2, 2.2, 2.2);
        }
        const mat = new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          roughness: 0.25,
          metalness: 0.25,
          transparent: true,
          opacity: 0.72,
        });
        cleanupMeshes.geos.push(geo);
        cleanupMeshes.mats.push(mat);

        const solid = new THREE.Mesh(geo, mat);
        solid.position.y = 1.45;
        group.add(solid);

        if (s.showEdges) {
          const edgeGeo = new THREE.EdgesGeometry(geo);
          const edgeMat = new THREE.LineBasicMaterial({ color: 0xf5b749 });
          cleanupMeshes.geos.push(edgeGeo);
          cleanupMeshes.mats.push(edgeMat);
          const lines = new THREE.LineSegments(edgeGeo, edgeMat);
          lines.position.y = 1.45;
          group.add(lines);
        }

        if (s.showVertices && s.shape !== 'sphere' && s.shape !== 'cylinder') {
          const posAttr = geo.attributes.position;
          const seen = new Set<string>();
          const sphereGeo = new THREE.SphereGeometry(0.11, 12, 12);
          const sphereMat = new THREE.MeshBasicMaterial({ color: 0xf472b6 });
          cleanupMeshes.geos.push(sphereGeo);
          cleanupMeshes.mats.push(sphereMat);

          for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const y = posAttr.getY(i);
            const z = posAttr.getZ(i);
            const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
            if (seen.has(key)) continue;
            seen.add(key);
            const dot = new THREE.Mesh(sphereGeo, sphereMat);
            dot.position.set(x, y + 1.45, z);
            group.add(dot);
          }
        }
      };

      const clock = new THREE.Clock();
      const animate = () => {
        rebuild();
        if (stateRef.current.variant === 'shapes') {
          group.rotation.y = clock.getElapsedTime() * 0.28;
        }
        controls?.update();
        renderer?.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      animate();

      return () => {
        cancelAnimationFrame(rafId);
        observer.disconnect();
        controls?.dispose();
        clearGroup();
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      setWebglFallback(true);
      return undefined;
    }
  }, []);

  const cavalieriVolume = (() => {
    if (shape === 'cone') return ((Math.PI * radius * radius * solidH) / 3).toFixed(2);
    if (shape === 'sphere') return (((4 / 3) * Math.PI * Math.pow(radius, 3))).toFixed(2);
    return (Math.PI * radius * radius * solidH).toFixed(2);
  })();

  return (
    <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
      <div className="glass-panel relative flex min-h-[390px] flex-col overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-sky-300 uppercase">
              3D Geometry & Volume Lab
            </span>
            <h3 className="font-display text-base font-bold text-white">
              {isShapes
                ? `Inspecting: ${SHAPE_INFO[shape].name}`
                : isVolume
                  ? `3D Unit Cube Aquarium (${len} × ${wid} × ${hei})`
                  : `Cavalieri Disk Slicer (${shape === 'cone' ? 'Cone' : shape === 'sphere' ? 'Sphere' : 'Cylinder'})`}
            </h3>
          </div>
          <div className="rounded-xl border border-sky-400/35 bg-sky-400/15 px-3 py-1 font-mono text-sm font-bold text-sky-200">
            {isShapes
              ? `F=${SHAPE_INFO[shape].f} · E=${SHAPE_INFO[shape].e} · V=${SHAPE_INFO[shape].v}`
              : isVolume
                ? `V = ${len * wid * hei} u³`
                : `V ≈ ${cavalieriVolume}`}
          </div>
        </div>

        <div ref={mountRef} className="relative min-h-[310px] flex-1">
          {webglFallback && (
            <div className="flex h-full items-center justify-center p-6 text-sm text-slate-300">
              3D WebGL unavailable — interactive readouts remain active on the right.
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 bg-slate-950/60 px-4 py-2.5 text-xs text-slate-300">
          {isShapes && <span>{SHAPE_INFO[shape].desc}</span>}
          {isVolume && (
            <MathTex tex={`V = (l \\times w) \\times h = (${len} \\times ${wid}) \\times ${hei} = ${len * wid * hei}\\text{ cubes}`} />
          )}
          {isCavalieri && (
            <MathTex
              tex={
                shape === 'cone'
                  ? `V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(${radius}^2)(${solidH}) \\approx ${cavalieriVolume}`
                  : shape === 'sphere'
                    ? `V = \\frac{4}{3}\\pi r^3 = \\frac{4}{3}\\pi(${radius}^3) \\approx ${cavalieriVolume}`
                    : `V = \\pi r^2 h = \\pi(${radius}^2)(${solidH}) \\approx ${cavalieriVolume}`
              }
            />
          )}
          <span className="text-[11px] text-slate-500">Drag to orbit 3D view</span>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="glass-panel space-y-4 rounded-2xl p-4">
          {isShapes && (
            <>
              <div>
                <div className="mb-2 text-xs font-bold text-slate-300">Choose 3D Solid</div>
                <div className="grid grid-cols-2 gap-2">
                  {(['cube', 'tetra', 'pyramid', 'cylinder', 'cone', 'sphere'] as ShapeKind[]).map(
                    (k) => (
                      <button
                        key={k}
                        onClick={() => {
                          soundEngine.playClick();
                          setShape(k);
                          setVisitedShapes((prev) => ({ ...prev, [k]: true }));
                        }}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          shape === k
                            ? 'border-sky-400 bg-sky-500/20 text-white'
                            : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {SHAPE_INFO[k].name}
                      </button>
                    )
                  )}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setShowEdges((v) => !v);
                  }}
                  className={`flex-1 rounded-xl border px-3 py-2 text-xs font-bold ${
                    showEdges
                      ? 'border-amber-400 bg-amber-400/20 text-amber-200'
                      : 'border-slate-700 bg-slate-900 text-slate-400'
                  }`}
                >
                  Highlight Edges
                </button>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setShowVertices((v) => !v);
                  }}
                  className={`flex-1 rounded-xl border px-3 py-2 text-xs font-bold ${
                    showVertices
                      ? 'border-pink-400 bg-pink-400/20 text-pink-200'
                      : 'border-slate-700 bg-slate-900 text-slate-400'
                  }`}
                >
                  Highlight Vertices
                </button>
              </div>
            </>
          )}

          {isVolume && (
            <div className="space-y-3">
              {[
                { label: 'Length (l)', val: len, set: setLen },
                { label: 'Width (w)', val: wid, set: setWid },
                { label: 'Height Layers (h)', val: hei, set: setHei },
              ].map((s) => (
                <label key={s.label} className="block space-y-1 text-xs">
                  <div className="flex justify-between font-semibold text-slate-200">
                    <span>{s.label}</span>
                    <span className="font-mono text-amber-300">{s.val}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={1}
                    value={s.val}
                    onChange={(e) => s.set(Number(e.target.value))}
                    className="w-full"
                  />
                </label>
              ))}
            </div>
          )}

          {isCavalieri && (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {(['cylinder', 'cone', 'sphere'] as ShapeKind[]).map((k) => (
                  <button
                    key={k}
                    onClick={() => {
                      soundEngine.playClick();
                      setShape(k);
                      const key = `${radius}-${solidH}`;
                      setCavalieriVisited((prev) => ({
                        ...prev,
                        [k === 'cylinder' ? 'cyl' : k === 'cone' ? 'cone' : 'other']: key,
                      }));
                    }}
                    className={`rounded-xl border px-2 py-2 text-xs font-bold capitalize ${
                      shape === k
                        ? 'border-indigo-400 bg-indigo-500/25 text-white'
                        : 'border-slate-800 bg-slate-900 text-slate-300'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>

              <label className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-slate-200">
                  <span>Radius (r)</span>
                  <span className="font-mono text-sky-300">{radius}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={3.5}
                  step={0.5}
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full"
                />
              </label>

              {shape !== 'sphere' && (
                <label className="block space-y-1 text-xs">
                  <div className="flex justify-between font-semibold text-slate-200">
                    <span>Vertical Height (h)</span>
                    <span className="font-mono text-sky-300">{solidH}</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={6}
                    step={0.5}
                    value={solidH}
                    onChange={(e) => setSolidH(Number(e.target.value))}
                    className="w-full"
                  />
                </label>
              )}

              <label className="block space-y-1 text-xs">
                <div className="flex justify-between font-semibold text-amber-200">
                  <span>Cavalieri Shear Tilt</span>
                  <span className="font-mono">{Math.round(shear * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={shear}
                  onChange={(e) => setShear(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </div>
          )}
        </div>

        <QuestSidebar concept={concept} completedQuests={completedQuests} />
      </div>
    </div>
  );
};
